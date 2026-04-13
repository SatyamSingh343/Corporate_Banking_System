package com.corpbank.system.repository;

import com.corpbank.system.model.CorporateClient;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CorporateClientRepository extends MongoRepository<CorporateClient, String> {
    List<CorporateClient> findByRmId(String rmId);

    // Search by name or industry for a specific RM
    @org.springframework.data.mongodb.repository.Query("{ 'rmId': ?0, $or: [ { 'name': { $regex: ?1, $options: 'i' } }, { 'industry': { $regex: ?1, $options: 'i' } } ] }")
    List<CorporateClient> searchClients(String rmId, String query);
}
