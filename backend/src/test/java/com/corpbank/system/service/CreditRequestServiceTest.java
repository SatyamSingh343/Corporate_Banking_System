package com.corpbank.system.service;

import com.corpbank.system.dto.request.CreditRequestDto;
import com.corpbank.system.dto.request.CreditRequestUpdateDto;
import com.corpbank.system.model.CreditRequest;
import com.corpbank.system.model.CreditRequestStatus;
import com.corpbank.system.repository.CreditRequestRepository;
import com.corpbank.system.repository.CorporateClientRepository;
import com.corpbank.system.model.CorporateClient;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class CreditRequestServiceTest {

    @Mock
    private CreditRequestRepository creditRequestRepository;

    @Mock
    private CorporateClientRepository clientRepository;

    @Mock
    private com.corpbank.system.repository.UserRepository userRepository;

    @InjectMocks
    private CreditRequestService creditRequestService;

    @Test
    void createCreditRequest_ShouldReturnSavedRequest() {
        CreditRequestDto dto = new CreditRequestDto();
        dto.setClientId("client-1");
        dto.setAmount(new BigDecimal("50000"));
        dto.setTenure(12);
        dto.setPurpose("Expansion");

        CorporateClient client = new CorporateClient();
        client.setId("client-1");
        client.setRmId("rm-1");
        client.setName("Acme Corp");

        when(clientRepository.findById("client-1")).thenReturn(Optional.of(client));
        // Mocking repo to return empty analyst list to skip assignment logic or handle
        // it
        when(userRepository.findByRole(any())).thenReturn(java.util.Collections.emptyList());

        CreditRequest savedRequest = new CreditRequest();
        savedRequest.setId("req-1");
        savedRequest.setAmount(dto.getAmount());
        savedRequest.setStatus(CreditRequestStatus.PENDING);
        savedRequest.setRmId("rm-1");

        when(creditRequestRepository.save(any(CreditRequest.class))).thenReturn(savedRequest);

        CreditRequest result = creditRequestService.createCreditRequest(dto, "rm-1");

        assertNotNull(result);
        assertEquals("req-1", result.getId());
        assertEquals(CreditRequestStatus.PENDING, result.getStatus());
        verify(creditRequestRepository, times(1)).save(any(CreditRequest.class));
    }

    @Test
    void getRequestsByRm_ShouldReturnList() {
        CreditRequest req = new CreditRequest();
        when(creditRequestRepository.findByRmId("rm-1")).thenReturn(Arrays.asList(req));

        List<CreditRequest> results = creditRequestService.getRequestsByRm("rm-1");

        assertFalse(results.isEmpty());
        verify(creditRequestRepository, times(1)).findByRmId("rm-1");
    }

    @Test
    void updateRequestStatus_ShouldUpdateAndReturn() {
        CreditRequest req = new CreditRequest();
        req.setId("req-1");
        req.setStatus(CreditRequestStatus.PENDING);
        req.setAssignedAnalystId("analyst-1"); // Important for validation

        CreditRequestUpdateDto updateDto = new CreditRequestUpdateDto();
        updateDto.setStatus(CreditRequestStatus.APPROVED);
        updateDto.setRemarks("Looks good");

        when(creditRequestRepository.findById("req-1")).thenReturn(Optional.of(req));
        when(creditRequestRepository.save(any(CreditRequest.class))).thenAnswer(i -> i.getArguments()[0]);

        CreditRequest updated = creditRequestService.updateRequestStatus("req-1", updateDto, "analyst-1");

        assertEquals(CreditRequestStatus.APPROVED, updated.getStatus());
        assertEquals("Looks good", updated.getRemarks());
    }

    @Test
    void updateRequestStatus_ShouldThrowException_WhenUnauthorizedAnalyst() {
        CreditRequest req = new CreditRequest();
        req.setId("req-1");
        req.setAssignedAnalystId("analyst-1");

        CreditRequestUpdateDto updateDto = new CreditRequestUpdateDto();

        when(creditRequestRepository.findById("req-1")).thenReturn(Optional.of(req));

        assertThrows(RuntimeException.class, () -> {
            creditRequestService.updateRequestStatus("req-1", updateDto, "wrong-analyst");
        });
    }

    @Test
    void assignAnalyst_ShouldUpdateAssignedAnalystId() {
        CreditRequest req = new CreditRequest();
        req.setId("req-1");
        req.setStatus(CreditRequestStatus.PENDING);

        com.corpbank.system.model.User analyst = new com.corpbank.system.model.User();
        analyst.setId("analyst-2");
        analyst.setRole(com.corpbank.system.model.Role.ANALYST);
        analyst.setUsername("analyst-user");

        when(creditRequestRepository.findById("req-1")).thenReturn(Optional.of(req));
        when(userRepository.findById("analyst-2")).thenReturn(Optional.of(analyst));
        when(creditRequestRepository.save(any(CreditRequest.class))).thenAnswer(i -> i.getArguments()[0]);

        CreditRequest result = creditRequestService.assignAnalyst("req-1", "analyst-2");

        assertEquals("analyst-2", result.getAssignedAnalystId());
        assertFalse(result.getHistory().isEmpty());
        assertTrue(result.getHistory().get(0).getRemarks().contains("analyst-user"));
    }

    @Test
    void assignAnalyst_ShouldThrowException_WhenUserIsNotAnalyst() {
        CreditRequest req = new CreditRequest();
        req.setId("req-1");

        com.corpbank.system.model.User rm = new com.corpbank.system.model.User();
        rm.setId("rm-1");
        rm.setRole(com.corpbank.system.model.Role.RELATIONSHIP_MANAGER);

        when(creditRequestRepository.findById("req-1")).thenReturn(Optional.of(req));
        when(userRepository.findById("rm-1")).thenReturn(Optional.of(rm));

        assertThrows(RuntimeException.class, () -> {
            creditRequestService.assignAnalyst("req-1", "rm-1");
        });
    }

    @Test
    void createCreditRequest_ShouldThrowException_WhenClientNotFound() {
        CreditRequestDto dto = new CreditRequestDto();
        dto.setClientId("unknown");
        when(clientRepository.findById("unknown")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> creditRequestService.createCreditRequest(dto, "rm-1"));
    }

    @Test
    void createCreditRequest_ShouldThrowException_WhenClientBelongsToOtherRm() {
        CreditRequestDto dto = new CreditRequestDto();
        dto.setClientId("client-1");
        CorporateClient client = new CorporateClient();
        client.setRmId("other-rm");
        when(clientRepository.findById("client-1")).thenReturn(Optional.of(client));
        assertThrows(RuntimeException.class, () -> creditRequestService.createCreditRequest(dto, "rm-1"));
    }

    @Test
    void getAllRequests_ShouldReturnList() {
        when(creditRequestRepository.findAll()).thenReturn(Arrays.asList(new CreditRequest()));
        List<CreditRequest> results = creditRequestService.getAllRequests();
        assertEquals(1, results.size());
    }

    @Test
    void getRequestsByAnalyst_ShouldReturnList() {
        when(creditRequestRepository.findByAssignedAnalystId("a1")).thenReturn(Arrays.asList(new CreditRequest()));
        List<CreditRequest> results = creditRequestService.getRequestsByAnalyst("a1");
        assertEquals(1, results.size());
    }

    @Test
    void getRequestById_ShouldReturnOptional() {
        CreditRequest req = new CreditRequest();
        when(creditRequestRepository.findById("r1")).thenReturn(Optional.of(req));
        assertTrue(creditRequestService.getRequestById("r1").isPresent());
    }

    @Test
    void updateRequestStatus_ShouldThrowException_WhenRequestNotFound() {
        when(creditRequestRepository.findById("r1")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class,
                () -> creditRequestService.updateRequestStatus("r1", new CreditRequestUpdateDto(), "u1"));
    }

    @Test
    void assignAnalyst_ShouldThrowException_WhenRequestNotFound() {
        when(creditRequestRepository.findById("r1")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> creditRequestService.assignAnalyst("r1", "a1"));
    }

    @Test
    void assignAnalyst_ShouldThrowException_WhenAnalystNotFound() {
        when(creditRequestRepository.findById("r1")).thenReturn(Optional.of(new CreditRequest()));
        when(userRepository.findById("a1")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> creditRequestService.assignAnalyst("r1", "a1"));
    }
}
