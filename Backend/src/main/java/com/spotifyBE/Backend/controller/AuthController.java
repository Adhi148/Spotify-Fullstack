package com.spotifyBE.Backend.controller;

import com.spotifyBE.Backend.payload.LoginDto;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.UserDetailsDto;
import com.spotifyBE.Backend.payload.UserDto;
import com.spotifyBE.Backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("Auth")
@CrossOrigin(origins = "*")
public class AuthController
{	

    @Autowired
    private AuthService authService;

    @PostMapping("register")
    public ResponseEntity<ResponseDto> registerUser (@RequestBody UserDto userDto)
    {
        ResponseDto responseDto = authService.registerUser(userDto);
        return ResponseEntity.status(HttpStatus.OK).body(responseDto);
    }

    @GetMapping("print")
    public ResponseEntity<String> print ()
    {
        return ResponseEntity.status(HttpStatus.OK).body("Hello");
    }
    
    @PostMapping("login")
    public ResponseEntity<LoginDto> login(@RequestBody UserDto userDto)
    {
    	LoginDto loginDto = authService.login(userDto);
    	return ResponseEntity.status(HttpStatus.OK).body(loginDto);
    }
    
    @GetMapping("getUserByEmail")
    public ResponseEntity<UserDetailsDto> getUserByEmail(@RequestParam String email)
    {
    	return ResponseEntity.status(HttpStatus.OK).body(authService.getUserByEmail(email));
    }
}
