package com.corpbank.system.model;

import java.time.LocalDateTime;

public class RequestHistory {
    private CreditRequestStatus status;
    private String remarks;
    private String actionBy;
    private LocalDateTime timestamp = LocalDateTime.now();

    public RequestHistory() {
    }

    public RequestHistory(CreditRequestStatus status, String remarks, String actionBy) {
        this.status = status;
        this.remarks = remarks;
        this.actionBy = actionBy;
    }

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

    public String getActionBy() {
        return actionBy;
    }

    public void setActionBy(String actionBy) {
        this.actionBy = actionBy;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
