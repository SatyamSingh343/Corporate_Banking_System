package com.corpbank.system.controller;

import com.corpbank.system.dto.request.ClientRequest;
import com.corpbank.system.model.CorporateClient;
import com.corpbank.system.security.UserDetailsImpl;
import com.corpbank.system.service.ClientService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api")
public class ClientController {

    @Autowired
    ClientService clientService;

    @PostMapping("/rm/clients")
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER')")
    public ResponseEntity<CorporateClient> createClient(@Valid @RequestBody ClientRequest clientRequest) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        return ResponseEntity.ok(clientService.createClient(clientRequest, userDetails.getId()));
    }

    @GetMapping("/clients")
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER') or hasRole('ANALYST') or hasRole('ADMIN')")
    public ResponseEntity<List<CorporateClient>> getClients() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
   

        boolean isRm = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_RELATIONSHIP_MANAGER"));

        if (isRm) {
            return ResponseEntity.ok(clientService.getClientsByRm(userDetails.getId()));
        } else {
          
            return ResponseEntity.ok(clientService.getClientsByRm(userDetails.getId())); // Fallback
        }
    }

    @GetMapping("/clients/{id}")
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER') or hasRole('ANALYST')")
    public ResponseEntity<?> getClientById(@PathVariable String id) {
        return clientService.getClientById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/rm/clients/{id}")
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER')")
    public ResponseEntity<CorporateClient> updateClient(@PathVariable String id,
            @Valid @RequestBody ClientRequest clientRequest) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        return ResponseEntity.ok(clientService.updateClient(id, clientRequest, userDetails.getId()));
    }

    @GetMapping("/rm/clients/search")
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER')")
    public ResponseEntity<List<CorporateClient>> searchClients(@RequestParam String query) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        return ResponseEntity.ok(clientService.searchClients(userDetails.getId(), query));
    }
}
