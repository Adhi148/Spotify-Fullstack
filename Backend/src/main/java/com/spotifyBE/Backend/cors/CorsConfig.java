package com.spotifyBE.Backend.cors;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:2001")
                .allowedMethods("*")
                .allowedHeaders("*");
    }
    
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
    	
        registry.addResourceHandler("/Images/**")
                .addResourceLocations("classpath:/static/Images/", "file:E:/Self-Projects/Spotify/Backend/src/main/resources/static/Images/");
        
        registry.addResourceHandler("/Songs/**")
                .addResourceLocations("classpath:/static/Songs/", "file:E:/Self-Projects/Spotify/Backend/src/main/resources/static/Songs/");
        
        registry.addResourceHandler("/Videos/**")
        		.addResourceLocations("classpath:/static/Videos/", "file:E:/Self-Projects/Spotify/Backend/src/main/resources/static/Videos/");
    }
}
