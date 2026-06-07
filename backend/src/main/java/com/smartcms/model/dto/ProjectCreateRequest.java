package com.smartcms.model.dto;

import com.smartcms.model.enums.BuildingType;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class ProjectCreateRequest {
    @NotBlank @Size(min = 3, max = 200)
    private String name;
    private String description;
    private BuildingType buildingType;
    @NotBlank
    private String address;
    private String city;
    private String state;
    private String pinCode;
    @DecimalMin("0.0")
    private BigDecimal landAreaSqft;
    @DecimalMin("0.0")
    private BigDecimal builtUpAreaSqft;
    @Min(1) @Max(100)
    private int numberOfFloors = 1;
    @NotNull @DecimalMin("0.0")
    private BigDecimal estimatedBudget;
    private LocalDate startDate;
    private LocalDate expectedEndDate;
}
