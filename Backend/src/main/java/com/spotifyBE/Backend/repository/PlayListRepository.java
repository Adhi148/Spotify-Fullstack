package com.spotifyBE.Backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spotifyBE.Backend.entity.Playlist;

public interface PlayListRepository extends JpaRepository<Playlist, String>
{

}
