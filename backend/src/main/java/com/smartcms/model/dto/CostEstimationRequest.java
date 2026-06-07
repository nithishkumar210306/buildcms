package com.smartcms.model.dto;

import com.smartcms.model.enums.BuildingType;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CostEstimationRequest {
    @NotNull
    private BuildingType buildingType;
    @NotNull @DecimalMin("100.0")
    private BigDecimal builtUpAreaSqft;
    @Min(1) @Max(50)
    private int numberOfFloors = 1;
    private String city;
    private String constructionQuality; // BASIC, STANDARD, PREMIUM, LUXURY
}
