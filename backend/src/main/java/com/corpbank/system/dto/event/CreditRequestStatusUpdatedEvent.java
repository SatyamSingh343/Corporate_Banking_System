package com.corpbank.system.dto.event;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreditRequestStatusUpdatedEvent {
    private String creditRequestId;
    private String status;
    private String analystId;
    private LocalDateTime timestamp;
}
