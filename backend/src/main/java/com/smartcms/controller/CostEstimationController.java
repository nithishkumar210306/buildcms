package com.smartcms.controller;

import com.smartcms.model.dto.*;
import com.smartcms.service.CostEstimationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/estimation")
@RequiredArgsConstructor
@Tag(name = "Cost Estimation", description = "AI-powered cost estimation")
@SecurityRequirement(name = "bearerAuth")
public class CostEstimationController {

    private final CostEstimationService costEstimationService;

    @PostMapping("/calculate")
    @Operation(summary = "Calculate construction cost estimate")
    public ResponseEntity<ApiResponse<CostEstimationResponse>> estimate(
        @Valid @RequestBody CostEstimationRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success(costEstimationService.estimateCost(request)));
    }
}
