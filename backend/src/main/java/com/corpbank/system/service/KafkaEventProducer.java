package com.corpbank.system.service;

import com.corpbank.system.config.KafkaConfig;
import com.corpbank.system.dto.event.CreditRequestCreatedEvent;
import com.corpbank.system.dto.event.CreditRequestStatusUpdatedEvent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class KafkaEventProducer {

    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;

    public void publishCreditRequestCreated(CreditRequestCreatedEvent event) {
        // Use creditRequestId as key to ensure ordering for the same request if needed
        kafkaTemplate.send(KafkaConfig.TOPIC_NAME, event.getCreditRequestId(), event);
        System.out.println("Published CreditRequestCreatedEvent: " + event);
    }

    public void publishCreditRequestStatusUpdated(CreditRequestStatusUpdatedEvent event) {
        kafkaTemplate.send(KafkaConfig.TOPIC_NAME, event.getCreditRequestId(), event);
        System.out.println("Published CreditRequestStatusUpdatedEvent: " + event);
    }
}
