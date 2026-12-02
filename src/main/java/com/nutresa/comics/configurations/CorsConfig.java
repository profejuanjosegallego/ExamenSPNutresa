
// Source code is decompiled from a .class file using FernFlower decompiler (from Intellij IDEA).
package com.nutresa.comics.configurations;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
   public CorsConfig() {
   }

   public void addCorsMappings(CorsRegistry registry) {
      registry.addMapping("/**").allowedOriginPatterns(new String[]{"*"}).allowedMethods(new String[]{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"}).allowedHeaders(new String[]{"*"}).exposedHeaders(new String[]{"*"}).allowCredentials(true).maxAge(3600L);
   }
}
