package com.spotifyBE.Backend.payload;

import com.spotifyBE.Backend.entity.User;

import lombok.Data;

@Data
public class LoginDto 
{
	public String message;
	public String error;
	public String token;
	public int statusCode;
	public User user;
}
