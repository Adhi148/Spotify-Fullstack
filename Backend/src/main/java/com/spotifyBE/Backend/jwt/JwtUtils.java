package com.spotifyBE.Backend.jwt;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;

@Component
public class JwtUtils 
{
	private SecretKey key;
    private  static  final long EXPIRATION_TIME = 86400000;

    public JwtUtils()
    {
        String secreteString = "843567893696976453275974432697R634976R738467TR678T34865R6834R8763T478378637664538745673865783678548735687R3";
        byte[] keyByte = secreteString.getBytes(StandardCharsets.UTF_8);
        this.key = new SecretKeySpec(keyByte, "HmacSHA256");
    }
    
    public String generateToken(String userName)
    {
    	return Jwts.builder()
    		.subject(userName)
    		.issuedAt(new Date(System.currentTimeMillis()))
    		.expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
    		.signWith(key)
    		.compact();
    }
    
    public String getUserNameFromToken(String token)
    {
    	Claims claims = Jwts.parser()
    			.verifyWith(key)
    			.build()
    			.parseSignedClaims(token)
    			.getPayload();
    	
    	return claims.getSubject();
    }
    
    public boolean isTokenValid(String token, UserDetails userDetails)
    {
        String username = getUserNameFromToken(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    public boolean isTokenExpired(String token)
    {
        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return claims.getExpiration().before(new Date());
    }
}
