package com.example.usermanagement.app;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/app-version")
public class AppVersionController {
    private final String latest;
    private final String downloadUrl;

    public AppVersionController(
            @Value("${APP_LATEST_VERSION:1.0.0}") String latest,
            @Value("${APP_DOWNLOAD_URL:}") String downloadUrl
    ) {
        this.latest = latest;
        this.downloadUrl = downloadUrl;
    }

    @GetMapping
    public Map<String, String> get() {
        return Map.of("latest", latest, "downloadUrl", downloadUrl);
    }
}
