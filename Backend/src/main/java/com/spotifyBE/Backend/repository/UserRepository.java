package com.spotifyBE.Backend.repository;

import com.spotifyBE.Backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, String>
{
    Optional<User> getUserByEmail(String email);
}
