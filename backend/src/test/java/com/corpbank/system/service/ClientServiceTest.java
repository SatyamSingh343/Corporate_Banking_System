package com.corpbank.system.service;

import com.corpbank.system.dto.request.ClientRequest;
import com.corpbank.system.model.CorporateClient;
import com.corpbank.system.repository.CorporateClientRepository;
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
public class ClientServiceTest {

    @Mock
    private CorporateClientRepository clientRepository;

    @InjectMocks
    private ClientService clientService;

    @Test
    void createClient_ShouldReturnSavedClient() {
        ClientRequest request = new ClientRequest();
        request.setName("Test Corp");
        request.setIndustry("Tech");
        request.setAnnualTurnover(new BigDecimal("1000000"));

        CorporateClient savedClient = new CorporateClient();
        savedClient.setId("client-1");
        savedClient.setName("Test Corp");
        savedClient.setRmId("rm-1");

        when(clientRepository.save(any(CorporateClient.class))).thenReturn(savedClient);

        CorporateClient result = clientService.createClient(request, "rm-1");

        assertNotNull(result);
        assertEquals("client-1", result.getId());
        assertEquals("Test Corp", result.getName());
        verify(clientRepository, times(1)).save(any(CorporateClient.class));
    }

    @Test
    void getClientsByRm_ShouldReturnList() {
        CorporateClient client = new CorporateClient();
        client.setId("1");
        when(clientRepository.findByRmId("rm-1")).thenReturn(Arrays.asList(client));

        List<CorporateClient> clients = clientService.getClientsByRm("rm-1");

        assertFalse(clients.isEmpty());
        assertEquals(1, clients.size());
        verify(clientRepository, times(1)).findByRmId("rm-1");
    }

    @Test
    void getClientById_ShouldReturnClient() {
        CorporateClient client = new CorporateClient();
        client.setId("1");
        when(clientRepository.findById("1")).thenReturn(Optional.of(client));

        Optional<CorporateClient> result = clientService.getClientById("1");

        assertTrue(result.isPresent());
        assertEquals("1", result.get().getId());
    }

    @Test
    void updateClient_ShouldUpdateAndReturn() {
        CorporateClient client = new CorporateClient();
        client.setId("1");
        client.setRmId("rm-1");

        ClientRequest request = new ClientRequest();
        request.setName("Updated Corp");

        when(clientRepository.findById("1")).thenReturn(Optional.of(client));
        when(clientRepository.save(any(CorporateClient.class))).thenAnswer(i -> i.getArguments()[0]);

        CorporateClient result = clientService.updateClient("1", request, "rm-1");

        assertEquals("Updated Corp", result.getName());
        verify(clientRepository, times(1)).save(any(CorporateClient.class));
    }

    @Test
    void updateClient_ShouldThrowException_WhenNotFound() {
        when(clientRepository.findById("1")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> clientService.updateClient("1", new ClientRequest(), "rm-1"));
    }

    @Test
    void updateClient_ShouldThrowException_WhenUnauthorized() {
        CorporateClient client = new CorporateClient();
        client.setId("1");
        client.setRmId("other-rm");

        when(clientRepository.findById("1")).thenReturn(Optional.of(client));

        assertThrows(RuntimeException.class, () -> clientService.updateClient("1", new ClientRequest(), "rm-1"));
    }

    @Test
    void searchClients_ShouldReturnList() {
        when(clientRepository.searchClients("rm-1", "test")).thenReturn(Arrays.asList(new CorporateClient()));
        List<CorporateClient> results = clientService.searchClients("rm-1", "test");
        assertEquals(1, results.size());
    }
}
