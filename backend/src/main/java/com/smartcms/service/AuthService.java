package com.smartcms.service;

import com.smartcms.exception.BadRequestException;
import com.smartcms.exception.ResourceNotFoundException;
import com.smartcms.model.dto.*;
import com.smartcms.model.entity.Tenant;
import com.smartcms.model.entity.User;
import com.smartcms.repository.TenantRepository;
import com.smartcms.repository.UserRepository;
import com.smartcms.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final TenantRepository tenantRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered: " + request.getEmail());
        }

        Tenant tenant;
        if (request.getTenantSubdomain() != null) {
            tenant = tenantRepository.findBySubdomain(request.getTenantSubdomain())
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));
        } else {
            // Create new tenant for admin registrations
            tenant = tenantRepository.save(Tenant.builder()
                .name(request.getName() + "'s Organization")
                .subdomain(request.getEmail().split("@")[0].toLowerCase().replaceAll("[^a-z0-9]", ""))
                .contactEmail(request.getEmail())
                .build());
        }

        User user = userRepository.save(User.builder()
            .tenant(tenant)
            .name(request.getName())
            .email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword()))
            .phoneNumber(request.getPhoneNumber())
            .role(request.getRole())
            .build());

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String accessToken = jwtService.generateToken(userDetails);
        String refreshToken = jwtService.generateRefreshToken(userDetails);

        user.setRefreshToken(refreshToken);
        userRepository.save(user);

        log.info("User registered: {} with role {}", user.getEmail(), user.getRole());

        return AuthResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .user(mapToDTO(user))
            .build();
    }

    @Transactional
    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String accessToken = jwtService.generateToken(userDetails);
        String refreshToken = jwtService.generateRefreshToken(userDetails);

        user.setLastLoginAt(LocalDateTime.now());
        user.setRefreshToken(refreshToken);
        userRepository.save(user);

        return AuthResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .user(mapToDTO(user))
            .build();
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .phoneNumber(user.getPhoneNumber())
            .role(user.getRole())
            .profilePictureUrl(user.getProfilePictureUrl())
            .isActive(user.isActive())
            .tenantId(user.getTenant().getId())
            .tenantName(user.getTenant().getName())
            .createdAt(user.getCreatedAt())
            .lastLoginAt(user.getLastLoginAt())
            .build();
    }
}
