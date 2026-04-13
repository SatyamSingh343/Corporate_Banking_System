package com.corpbank.system.service;

import com.corpbank.system.dto.request.CreditRequestDto;
import com.corpbank.system.dto.request.CreditRequestUpdateDto;
import com.corpbank.system.dto.event.CreditRequestCreatedEvent;
import com.corpbank.system.dto.event.CreditRequestStatusUpdatedEvent;
import com.corpbank.system.model.CreditRequest;
import com.corpbank.system.model.CreditRequestStatus;
import com.corpbank.system.repository.CreditRequestRepository;
import com.corpbank.system.repository.CorporateClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CreditRequestService {
    @Autowired
    CreditRequestRepository creditRequestRepository;

    @Autowired
    CorporateClientRepository clientRepository;

    @Autowired
    com.corpbank.system.repository.UserRepository userRepository;

    @Autowired
    KafkaEventProducer kafkaEventProducer;

    public CreditRequest createCreditRequest(CreditRequestDto requestDto, String rmId) {
        // Validate that the client belongs to this RM
        var client = clientRepository.findById(requestDto.getClientId())
                .orElseThrow(() -> new RuntimeException("Client not found"));

        if (!client.getRmId().equals(rmId)) {
            throw new RuntimeException("Unauthorized: You can only submit requests for your own clients.");
        }

        CreditRequest creditRequest = new CreditRequest();
        creditRequest.setClientId(requestDto.getClientId());
        creditRequest.setAmount(requestDto.getAmount());
        creditRequest.setTenure(requestDto.getTenure());
        creditRequest.setPurpose(requestDto.getPurpose());
        creditRequest.setStatus(CreditRequestStatus.PENDING);
        creditRequest.setRmId(rmId);
        creditRequest.setClientName(client.getName());

        // Auto-Assignment Logic (Random Round Robin simulation)
        List<com.corpbank.system.model.User> analysts = userRepository
                .findByRole(com.corpbank.system.model.Role.ANALYST);
        if (!analysts.isEmpty()) {
            // Pick random for now. In prod, use AtomicInteger round-robin or load
            // balancing.
            int randomIndex = (int) (Math.random() * analysts.size());
            creditRequest.setAssignedAnalystId(analysts.get(randomIndex).getId());
        }

        CreditRequest savedRequest = creditRequestRepository.save(creditRequest);

        kafkaEventProducer.publishCreditRequestCreated(new CreditRequestCreatedEvent(
                savedRequest.getId(),
                savedRequest.getRmId(),
                java.time.LocalDateTime.now(),
                savedRequest.getStatus().toString()));

        return savedRequest;
    }

    public List<CreditRequest> getRequestsByRm(String rmId) {
        return creditRequestRepository.findByRmId(rmId);
    }

    public List<CreditRequest> getAllRequests() {
        return creditRequestRepository.findAll();
    }

    // New: Get requests for specific analyst
    public List<CreditRequest> getRequestsByAnalyst(String analystId) {
        return creditRequestRepository.findByAssignedAnalystId(analystId);
    }

    public Optional<CreditRequest> getRequestById(String id) {
        return creditRequestRepository.findById(id);
    }

    public CreditRequest updateRequestStatus(String id, CreditRequestUpdateDto updateDto, String userId) {
        return creditRequestRepository.findById(id).map(original -> {
            // Check assignment
            if (original.getAssignedAnalystId() != null && !original.getAssignedAnalystId().equals(userId)) {
                throw new RuntimeException("Unauthorized: You are not the assigned analyst for this request.");
            }

            // Add History
            com.corpbank.system.model.RequestHistory historyEntry = new com.corpbank.system.model.RequestHistory(
                    updateDto.getStatus(),
                    updateDto.getRemarks(),
                    userId // Storing ID for now, could fetch username
            );
            original.getHistory().add(historyEntry);

            original.setStatus(updateDto.getStatus());
            original.setRemarks(updateDto.getRemarks());
            CreditRequest savedRequest = creditRequestRepository.save(original);

            kafkaEventProducer.publishCreditRequestStatusUpdated(new CreditRequestStatusUpdatedEvent(
                    savedRequest.getId(),
                    savedRequest.getStatus().toString(),
                    userId,
                    java.time.LocalDateTime.now()));

            return savedRequest;
        }).orElseThrow(() -> new RuntimeException("Credit Request not found"));
    }

    public CreditRequest assignAnalyst(String id, String analystId) {
        return creditRequestRepository.findById(id).map(request -> {
            com.corpbank.system.model.User analyst = userRepository.findById(analystId)
                    .orElseThrow(() -> new RuntimeException("Analyst not found"));

            if (analyst.getRole() != com.corpbank.system.model.Role.ANALYST) {
                throw new RuntimeException("Selected user is not an Analyst");
            }

            request.setAssignedAnalystId(analystId);

            // Log history for assignment
            com.corpbank.system.model.RequestHistory historyEntry = new com.corpbank.system.model.RequestHistory(
                    request.getStatus(),
                    "Manually assigned to analyst: " + analyst.getUsername(),
                    "ADMIN" // Static for now, could pass adminId
            );
            request.getHistory().add(historyEntry);

            return creditRequestRepository.save(request);
        }).orElseThrow(() -> new RuntimeException("Credit Request not found"));
    }
}
