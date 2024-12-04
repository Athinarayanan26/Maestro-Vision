package com.gsnms.server.advice;

import com.gsnms.server.exception.TokenRefreshException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class TokenControllerAdvice {

    @ExceptionHandler(value = TokenRefreshException.class)
    @ResponseStatus(HttpStatus.FORBIDDEN)  // This will set the status code to 403
    public Map<String, Object> handleTokenRefreshException(TokenRefreshException ex, WebRequest request) {
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("message", ex.getMessage());  // Message from the exception
        errorResponse.put("statusCode", HttpStatus.FORBIDDEN.value());  // The status code (403 in this case)
        return errorResponse;
    }
}

