package com.spotifyBE.Backend.service.serviceImplementation;

import com.spotifyBE.Backend.entity.User;
import com.spotifyBE.Backend.jwt.JwtUtils;
import com.spotifyBE.Backend.payload.LoginDto;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.UserDetailsDto;
import com.spotifyBE.Backend.payload.UserDto;
import com.spotifyBE.Backend.repository.UserRepository;
import com.spotifyBE.Backend.service.AuthService;

import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImplementation implements AuthService
{

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper ;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    @Lazy
    private AuthenticationManager manager;
    
    @Autowired
    private JwtUtils jwtUtils;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.getUserByEmail(username).orElseThrow(() -> new UsernameNotFoundException("User Not Found"));
    }

    @Override
    public ResponseDto registerUser(UserDto userDto) {
    	
    	ResponseDto responseDto = new ResponseDto();
    	Optional<User> existingUser =  userRepository.getUserByEmail(userDto.getEmail());
    	
    	if(existingUser.isPresent())
    	{
    		responseDto.setError("User Exists");
            responseDto.setStatusCode(HttpStatus.FORBIDDEN.value());
            return responseDto;
    	}

        try {
            User user = modelMapper.map(userDto, User.class);
            user.setPassword(passwordEncoder.encode(userDto.getPassword()));
            userRepository.save(user);
            responseDto.setMessage("User Created Successfully");
            responseDto.setStatusCode(HttpStatus.OK.value());
            return responseDto;
        } catch (Exception e) {
            responseDto.setError("Failed to create user" + " " + e.getMessage());
            responseDto.setStatusCode(HttpStatus.FORBIDDEN.value());
            return responseDto;
        }
    }

	@Override
	public LoginDto login(UserDto userDto) {
		try {
			Authentication authentication = new UsernamePasswordAuthenticationToken(userDto.getEmail(),
					userDto.getPassword());
			authentication = manager.authenticate(authentication);
			
			Optional<User> user = userRepository.getUserByEmail(authentication.getName());


			LoginDto response = new LoginDto();
			response.setMessage("Login Success");
			response.setToken(jwtUtils.generateToken(authentication.getName()));
			response.setStatusCode(HttpStatus.OK.value());
			response.setUser(user.get());

			return response;

		} catch (Exception e) {
			LoginDto errorDto = new LoginDto();
			errorDto.setError(e.getMessage());
			errorDto.setStatusCode(HttpStatus.INTERNAL_SERVER_ERROR.value());
			return errorDto;
		}
	}

	@Override
	public com.spotifyBE.Backend.payload.UserDetailsDto getUserByEmail(String email) {
		User user = userRepository.getUserByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User Not Found"));
		UserDetailsDto userDetailsDto = new UserDetailsDto();
		userDetailsDto.setEmail(user.getEmail());
		userDetailsDto.setGender(user.getGender());
		userDetailsDto.setId(user.getId());
		userDetailsDto.setName(user.getName());
		return userDetailsDto;
	}
	
	
}
