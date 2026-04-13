package com.corpbank.system.repository;

import com.corpbank.system.model.CreditRequest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CreditRequestRepository extends MongoRepository<CreditRequest, String> {
    List<CreditRequest> findByRmId(String rmId);

    List<CreditRequest> findByClientId(String clientId);

    List<CreditRequest> findByAssignedAnalystId(String assignedAnalystId);
}
