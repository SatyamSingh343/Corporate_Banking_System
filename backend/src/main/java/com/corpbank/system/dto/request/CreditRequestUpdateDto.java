package com.corpbank.system.dto.request;

import com.corpbank.system.model.CreditRequestStatus;
import jakarta.validation.constraints.NotNull;

public class CreditRequestUpdateDto {
    @NotNull(message = "Status is required")
    private CreditRequestStatus status;

    private String remarks;

    public CreditRequestStatus getStatus() {
        return status;
    }

    public void setStatus(CreditRequestStatus status) {
        this.status = status;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
