package com.corpbank.system.dto.event;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreditRequestCreatedEvent {
    private String creditRequestId;
    private String rmId;
    private LocalDateTime timestamp;
    private String status;
}
