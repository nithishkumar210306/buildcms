package com.smartcms.model.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class CostEstimationResponse {
    private BigDecimal totalEstimatedCost;
    private BigDecimal costPerSqft;
    private int estimatedDurationMonths;
    private List<MaterialBreakdown> materials;
    private Map<String, BigDecimal> costBreakdown;
    private String constructionQuality;
    private String aiConfidenceScore;
    private List<String> suggestions;

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class MaterialBreakdown {
        private String materialName;
        private BigDecimal quantity;
        private String unit;
        private BigDecimal unitCost;
        private BigDecimal totalCost;
    }
}
