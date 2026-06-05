package com.calculator.controller;

import com.calculator.dto.EvaluateRequest;
import com.calculator.dto.EvaluateResponse;
import com.calculator.dto.HistoryEntryResponse;
import com.calculator.service.CalculatorService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/calculator")
public class CalculatorController {
    // Endpoints v1: POST /evaluate, GET /history (ver AGENTS.md)

    private final CalculatorService service;

    public CalculatorController(CalculatorService service) {
        this.service = service;
    }

    @PostMapping("/evaluate")
    public EvaluateResponse evaluate(@Valid @RequestBody EvaluateRequest request) {
        return service.evaluate(request);
    }

    @GetMapping("/history")
    public List<HistoryEntryResponse> history() {
        return service.getHistory();
    }
}
