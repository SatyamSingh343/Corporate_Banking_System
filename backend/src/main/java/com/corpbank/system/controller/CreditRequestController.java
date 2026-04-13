package com.corpbank.system.controller;

import com.corpbank.system.dto.request.CreditAssignmentDto;
import com.corpbank.system.dto.request.CreditRequestDto;
import com.corpbank.system.dto.request.CreditRequestUpdateDto;
import com.corpbank.system.model.CreditRequest;
import com.corpbank.system.security.UserDetailsImpl;
import com.corpbank.system.service.CreditRequestService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/credit-requests")
public class CreditRequestController {

    @Autowired
    CreditRequestService creditRequestService;

    @PostMapping
    @PreAuthorize("hasRole('RELATIONSHIP_MANAGER')")
    public ResponseEntity<CreditRequest> createRequest(@Valid @RequestBody CreditRequestDto request) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        return ResponseEntity.ok(creditRequestService.createCreditRequest(request, userDetails.getId()));
    }

    @GetMapping
    public ResponseEntity<List<CreditRequest>> getAllRequests() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();

        boolean isRm = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_RELATIONSHIP_MANAGER"));

        boolean isAnalyst = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ANALYST"));

        if (isRm) {
            return ResponseEntity.ok(creditRequestService.getRequestsByRm(userDetails.getId()));
        } else if (isAnalyst) {
            // Filter by Assigned Analyst
            return ResponseEntity.ok(creditRequestService.getRequestsByAnalyst(userDetails.getId()));
        } else {
            // Admin can view all
            return ResponseEntity.ok(creditRequestService.getAllRequests());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getRequestById(@PathVariable String id) {
        return creditRequestService.getRequestById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ANALYST')")
    public ResponseEntity<?> updateRequest(@PathVariable String id,
            @Valid @RequestBody CreditRequestUpdateDto updateDto) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                    .getPrincipal();
            return ResponseEntity.ok(creditRequestService.updateRequestStatus(id, updateDto, userDetails.getId()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> assignAnalyst(@PathVariable String id,
            @Valid @RequestBody CreditAssignmentDto assignmentDto) {
        try {
            return ResponseEntity.ok(creditRequestService.assignAnalyst(id, assignmentDto.getAnalystId()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
