package com.smartcms.util;

import com.smartcms.exception.BadRequestException;
import com.smartcms.model.entity.User;
import com.smartcms.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class SecurityUtils {

    private static UserRepository userRepository;

    public SecurityUtils(UserRepository userRepository) {
        SecurityUtils.userRepository = userRepository;
    }

    public static String getCurrentUserEmail() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new BadRequestException("Not authenticated");
        }
        return auth.getName();
    }

    public static User getCurrentUser() {
        return userRepository.findByEmail(getCurrentUserEmail())
            .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public static UUID getCurrentUserId() {
        return getCurrentUser().getId();
    }

    public static UUID getCurrentTenantId() {
        return getCurrentUser().getTenant().getId();
    }
}
