package com.smartcms.service;

import com.smartcms.model.dto.CostEstimationRequest;
import com.smartcms.model.dto.CostEstimationResponse;
import com.smartcms.model.dto.CostEstimationResponse.MaterialBreakdown;
import com.smartcms.model.enums.BuildingType;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@Service
@Slf4j
public class CostEstimationService {

    // Material rates per sqft (INR) - can be loaded from DB/config
    private static final Map<String, Double> BASE_COST_PER_SQFT = Map.of(
        "BASIC", 1800.0,
        "STANDARD", 2500.0,
        "PREMIUM", 3500.0,
        "LUXURY", 5000.0
    );

    // City multipliers
    private static final Map<String, Double> CITY_MULTIPLIERS = Map.of(
        "MUMBAI", 1.4, "DELHI", 1.3, "BANGALORE", 1.25, "HYDERABAD", 1.2,
        "CHENNAI", 1.15, "PUNE", 1.1, "KOLKATA", 1.05, "AHMEDABAD", 1.0
    );

    // Material quantities per 1000 sqft (approximate)
    private static final double CEMENT_BAGS_PER_1000SQFT = 400.0;
    private static final double STEEL_KG_PER_1000SQFT = 45.0;
    private static final double BRICKS_PER_1000SQFT = 8000.0;
    private static final double SAND_CFT_PER_1000SQFT = 1200.0;
    private static final double AGGREGATE_CFT_PER_1000SQFT = 900.0;
    private static final double PAINT_LITERS_PER_1000SQFT = 30.0;
    private static final double TILES_SQFT_PER_1000SQFT = 800.0;

    // Current material costs (INR) - in production, load from price database
    private static final double CEMENT_COST_PER_BAG = 380.0;
    private static final double STEEL_COST_PER_KG = 70.0;
    private static final double BRICK_COST_PER_UNIT = 8.5;
    private static final double SAND_COST_PER_CFT = 45.0;
    private static final double AGGREGATE_COST_PER_CFT = 55.0;
    private static final double PAINT_COST_PER_LITER = 220.0;
    private static final double TILES_COST_PER_SQFT = 75.0;

    public CostEstimationResponse estimateCost(CostEstimationRequest request) {
        String quality = request.getConstructionQuality() != null
            ? request.getConstructionQuality().toUpperCase()
            : "STANDARD";

        double baseCostPerSqft = BASE_COST_PER_SQFT.getOrDefault(quality, 2500.0);
        double cityMultiplier = getCityMultiplier(request.getCity());
        double floorMultiplier = getFloorMultiplier(request.getNumberOfFloors());
        double typeMultiplier = getBuildingTypeMultiplier(request.getBuildingType());

        double sqft = request.getBuiltUpAreaSqft().doubleValue();
        double effectiveCostPerSqft = baseCostPerSqft * cityMultiplier * floorMultiplier * typeMultiplier;
        double totalCost = sqft * effectiveCostPerSqft;

        // Calculate material breakdown
        List<MaterialBreakdown> materials = calculateMaterials(sqft, quality, cityMultiplier);

        // Cost breakdown by category
        Map<String, BigDecimal> costBreakdown = calculateCostBreakdown(totalCost);

        // Estimated duration
        int durationMonths = estimateDuration(sqft, request.getNumberOfFloors());

        // AI confidence and suggestions
        String confidence = calculateConfidence(request);
        List<String> suggestions = generateSuggestions(request, totalCost);

        return CostEstimationResponse.builder()
            .totalEstimatedCost(BigDecimal.valueOf(totalCost).setScale(2, RoundingMode.HALF_UP))
            .costPerSqft(BigDecimal.valueOf(effectiveCostPerSqft).setScale(2, RoundingMode.HALF_UP))
            .estimatedDurationMonths(durationMonths)
            .materials(materials)
            .costBreakdown(costBreakdown)
            .constructionQuality(quality)
            .aiConfidenceScore(confidence)
            .suggestions(suggestions)
            .build();
    }

    private List<MaterialBreakdown> calculateMaterials(double sqft, String quality, double cityMultiplier) {
        double factor = sqft / 1000.0;
        double qualityFactor = switch (quality) {
            case "BASIC" -> 0.85;
            case "PREMIUM" -> 1.2;
            case "LUXURY" -> 1.5;
            default -> 1.0;
        };

        List<MaterialBreakdown> materials = new ArrayList<>();

        double cementQty = CEMENT_BAGS_PER_1000SQFT * factor * qualityFactor;
        materials.add(MaterialBreakdown.builder()
            .materialName("Cement (OPC 53 Grade)")
            .quantity(BigDecimal.valueOf(cementQty).setScale(0, RoundingMode.HALF_UP))
            .unit("Bags (50kg)")
            .unitCost(BigDecimal.valueOf(CEMENT_COST_PER_BAG * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(cementQty * CEMENT_COST_PER_BAG * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        double steelQty = STEEL_KG_PER_1000SQFT * factor * qualityFactor * 1000;
        materials.add(MaterialBreakdown.builder()
            .materialName("TMT Steel Bars")
            .quantity(BigDecimal.valueOf(steelQty).setScale(0, RoundingMode.HALF_UP))
            .unit("Kg")
            .unitCost(BigDecimal.valueOf(STEEL_COST_PER_KG * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(steelQty * STEEL_COST_PER_KG * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        double bricksQty = BRICKS_PER_1000SQFT * factor;
        materials.add(MaterialBreakdown.builder()
            .materialName("Bricks (Red Clay / AAC)")
            .quantity(BigDecimal.valueOf(bricksQty).setScale(0, RoundingMode.HALF_UP))
            .unit("Units")
            .unitCost(BigDecimal.valueOf(BRICK_COST_PER_UNIT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(bricksQty * BRICK_COST_PER_UNIT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        double sandQty = SAND_CFT_PER_1000SQFT * factor;
        materials.add(MaterialBreakdown.builder()
            .materialName("River Sand / M-Sand")
            .quantity(BigDecimal.valueOf(sandQty).setScale(0, RoundingMode.HALF_UP))
            .unit("CFT")
            .unitCost(BigDecimal.valueOf(SAND_COST_PER_CFT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(sandQty * SAND_COST_PER_CFT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        double aggregateQty = AGGREGATE_CFT_PER_1000SQFT * factor;
        materials.add(MaterialBreakdown.builder()
            .materialName("Coarse Aggregate (20mm)")
            .quantity(BigDecimal.valueOf(aggregateQty).setScale(0, RoundingMode.HALF_UP))
            .unit("CFT")
            .unitCost(BigDecimal.valueOf(AGGREGATE_COST_PER_CFT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(aggregateQty * AGGREGATE_COST_PER_CFT * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        double tilesQty = TILES_SQFT_PER_1000SQFT * factor * qualityFactor;
        materials.add(MaterialBreakdown.builder()
            .materialName("Floor & Wall Tiles")
            .quantity(BigDecimal.valueOf(tilesQty).setScale(0, RoundingMode.HALF_UP))
            .unit("Sqft")
            .unitCost(BigDecimal.valueOf(TILES_COST_PER_SQFT * qualityFactor * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .totalCost(BigDecimal.valueOf(tilesQty * TILES_COST_PER_SQFT * qualityFactor * cityMultiplier).setScale(2, RoundingMode.HALF_UP))
            .build());

        return materials;
    }

    private Map<String, BigDecimal> calculateCostBreakdown(double total) {
        Map<String, BigDecimal> breakdown = new LinkedHashMap<>();
        breakdown.put("Foundation & Structure", pct(total, 30));
        breakdown.put("Brickwork & Masonry", pct(total, 15));
        breakdown.put("Roofing", pct(total, 10));
        breakdown.put("Plumbing", pct(total, 8));
        breakdown.put("Electrical", pct(total, 7));
        breakdown.put("Flooring & Tiling", pct(total, 10));
        breakdown.put("Doors & Windows", pct(total, 7));
        breakdown.put("Painting & Finishing", pct(total, 8));
        breakdown.put("Miscellaneous", pct(total, 5));
        return breakdown;
    }

    private BigDecimal pct(double total, double percent) {
        return BigDecimal.valueOf(total * percent / 100).setScale(2, RoundingMode.HALF_UP);
    }

    private double getCityMultiplier(String city) {
        if (city == null) return 1.0;
        return CITY_MULTIPLIERS.getOrDefault(city.toUpperCase().trim(), 1.0);
    }

    private double getFloorMultiplier(int floors) {
        if (floors <= 1) return 1.0;
        if (floors <= 3) return 1.0 + (floors - 1) * 0.08;
        return 1.24 + (floors - 3) * 0.05;
    }

    private double getBuildingTypeMultiplier(BuildingType type) {
        if (type == null) return 1.0;
        return switch (type) {
            case RESIDENTIAL_HOUSE -> 1.0;
            case APARTMENT -> 1.1;
            case VILLA -> 1.3;
            case COMMERCIAL -> 1.2;
            case INDUSTRIAL -> 0.9;
            case DUPLEX -> 1.05;
            case WAREHOUSE -> 0.75;
        };
    }

    private int estimateDuration(double sqft, int floors) {
        int baseDays = (int) (sqft / 50); // ~50 sqft per day
        int floorBonus = (floors - 1) * 30;
        int totalDays = baseDays + floorBonus;
        return Math.max(3, (totalDays / 30));
    }

    private String calculateConfidence(CostEstimationRequest request) {
        int score = 70;
        if (request.getCity() != null && CITY_MULTIPLIERS.containsKey(request.getCity().toUpperCase())) score += 10;
        if (request.getBuildingType() != null) score += 10;
        if (request.getConstructionQuality() != null) score += 5;
        return score + "%";
    }

    private List<String> generateSuggestions(CostEstimationRequest request, double totalCost) {
        List<String> suggestions = new ArrayList<>();
        if (request.getNumberOfFloors() > 3)
            suggestions.add("For buildings above G+3, consider using RCC framed structure for better stability.");
        if (totalCost > 5000000)
            suggestions.add("Consider phased construction to manage cash flow effectively.");
        suggestions.add("Allocate 10-15% of budget as contingency for unforeseen expenses.");
        suggestions.add("Get at least 3 contractor quotes before finalizing for better pricing.");
        if ("LUXURY".equals(request.getConstructionQuality()))
            suggestions.add("Luxury finishes may require specialized contractors - plan procurement early.");
        return suggestions;
    }
}
