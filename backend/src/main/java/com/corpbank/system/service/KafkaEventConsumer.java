package com.corpbank.system.service;

import com.corpbank.system.config.KafkaConfig;
import com.corpbank.system.dto.event.CreditRequestCreatedEvent;
import com.corpbank.system.dto.event.CreditRequestStatusUpdatedEvent;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaEventConsumer {

    @KafkaListener(topics = KafkaConfig.TOPIC_NAME, groupId = "corpbank-group")
    public void consume(Object event) {
        // Since we configured JsonDeserializer and trusted packages,
        // Spring might deserialize into LinkedHashMap if the type isn't inferred
        // or into the specific class if we had separate listeners or headers.
        // However, with "Object", it might get a LinkedHashMap or the specific object
        // depending on headers.
        // For simplicity and to meet the "Deserialize incoming events" and "Log"
        // requirement:

        System.out.println("Received event: " + event);

        if (event instanceof CreditRequestCreatedEvent) {
            System.out.println("Type: " + CreditRequestCreatedEvent.class.getSimpleName());
        } else if (event instanceof CreditRequestStatusUpdatedEvent) {
            System.out.println("Type: " + CreditRequestStatusUpdatedEvent.class.getSimpleName());
        }
    }
}
