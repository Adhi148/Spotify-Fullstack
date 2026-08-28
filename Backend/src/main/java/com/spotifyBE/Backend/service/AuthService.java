package com.spotifyBE.Backend.service;

import com.spotifyBE.Backend.payload.LoginDto;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.UserDetailsDto;
import com.spotifyBE.Backend.payload.UserDto;
import org.springframework.security.core.userdetails.UserDetailsService;

public interface AuthService extends UserDetailsService
{
    ResponseDto registerUser(UserDto userDto);
    LoginDto login(UserDto userDto);
    UserDetailsDto getUserByEmail(String email);
}
