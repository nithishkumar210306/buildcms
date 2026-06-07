package com.smartcms.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.servers.Server;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
    info = @Info(
        title = "Smart Construction Management System API",
        version = "1.0.0",
        description = "Industry-ready SaaS platform for construction project management. " +
            "Provides end-to-end management for construction projects including planning, estimation, " +
            "contractor management, worker tracking, and budget monitoring.",
        contact = @Contact(name = "SmartCMS Support", email = "support@smartcms.com"),
        license = @License(name = "MIT License")
    ),
    servers = {
        @Server(url = "/api", description = "Default Server"),
        @Server(url = "https://api.smartcms.com/api", description = "Production Server")
    }
)
@SecurityScheme(
    name = "bearerAuth",
    type = SecuritySchemeType.HTTP,
    bearerFormat = "JWT",
    scheme = "bearer"
)
public class OpenApiConfig {}
