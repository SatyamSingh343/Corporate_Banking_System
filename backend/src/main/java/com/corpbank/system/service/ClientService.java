package com.corpbank.system.service;

import com.corpbank.system.dto.request.ClientRequest;
import com.corpbank.system.model.CorporateClient;
import com.corpbank.system.repository.CorporateClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {
    @Autowired
    CorporateClientRepository clientRepository;

    public CorporateClient createClient(ClientRequest request, String rmId) {
        CorporateClient client = new CorporateClient();
        client.setName(request.getName());
        client.setIndustry(request.getIndustry());
        client.setAddress(request.getAddress());
        client.setPrimaryContactName(request.getPrimaryContactName());
        client.setPrimaryContactEmail(request.getPrimaryContactEmail());
        client.setPrimaryContactPhone(request.getPrimaryContactPhone());
        client.setAnnualTurnover(request.getAnnualTurnover());
        client.setDocumentsSubmitted(request.isDocumentsSubmitted());
        client.setRmId(rmId);
        return clientRepository.save(client);
    }

    public List<CorporateClient> getClientsByRm(String rmId) {
        return clientRepository.findByRmId(rmId);
    }

    public Optional<CorporateClient> getClientById(String id) {
        return clientRepository.findById(id);
    }

    public CorporateClient updateClient(String id, ClientRequest request, String rmId) {
        CorporateClient client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        if (!client.getRmId().equals(rmId)) {
            throw new RuntimeException("Unauthorized: You can only update your own clients.");
        }

        client.setName(request.getName());
        client.setIndustry(request.getIndustry());
        client.setAddress(request.getAddress());
        client.setPrimaryContactName(request.getPrimaryContactName());
        client.setPrimaryContactEmail(request.getPrimaryContactEmail());
        client.setPrimaryContactPhone(request.getPrimaryContactPhone());
        client.setAnnualTurnover(request.getAnnualTurnover());
        client.setDocumentsSubmitted(request.isDocumentsSubmitted());

        return clientRepository.save(client);
    }

    public List<CorporateClient> searchClients(String rmId, String query) {
        return clientRepository.searchClients(rmId, query);
    }
}
