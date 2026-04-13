package com.corpbank.system.dto.request;

import jakarta.validation.constraints.NotBlank;

public class CreditAssignmentDto {
    @NotBlank
    private String analystId;

    public String getAnalystId() {
        return analystId;
    }

    public void setAnalystId(String analystId) {
        this.analystId = analystId;
    }
}
