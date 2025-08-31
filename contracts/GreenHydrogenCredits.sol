// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title GreenHydrogenCredits
 * @dev A smart contract for managing green hydrogen credits as non-fungible tokens (NFTs)
 * Each token represents a specific volume of green hydrogen credits
 */
contract GreenHydrogenCredits is ERC721, AccessControl {
    // Role for authorized issuers who can mint credits
    bytes32 public constant ISSUER_ROLE = keccak256("ISSUER_ROLE");
    
    // Counter for token IDs
    uint256 private _tokenIds;
    
    // Mapping to store volume data for each token
    mapping(uint256 => uint256) private _tokenVolumes;
    
    // Events
    event CreditMinted(address indexed to, uint256 indexed tokenId, uint256 volume);
    
    /**
     * @dev Constructor sets up the contract with initial roles
     * @param name The name of the NFT collection
     * @param symbol The symbol of the NFT collection
     * @param issuer The address that will have issuer permissions
     */
    constructor(
        string memory name,
        string memory symbol,
        address issuer
    ) ERC721(name, symbol) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ISSUER_ROLE, issuer);
    }
    
    /**
     * @dev Mints a new green hydrogen credit NFT
     * @param to The address that will receive the NFT
     * @param volume The volume of green hydrogen credits represented by this token
     * @return tokenId The ID of the newly minted token
     */
    function mintCredit(address to, uint256 volume) 
        external 
        onlyRole(ISSUER_ROLE) 
        returns (uint256 tokenId) 
    {
        require(to != address(0), "GreenHydrogenCredits: cannot mint to zero address");
        require(volume > 0, "GreenHydrogenCredits: volume must be greater than zero");
        
        _tokenIds++;
        tokenId = _tokenIds;
        
        _tokenVolumes[tokenId] = volume;
        _safeMint(to, tokenId);
        
        emit CreditMinted(to, tokenId, volume);
        
        return tokenId;
    }
    
    /**
     * @dev Returns the volume of green hydrogen credits for a specific token
     * @param tokenId The ID of the token
     * @return The volume of credits
     */
    function getTokenVolume(uint256 tokenId) external view returns (uint256) {
        require(tokenId > 0 && tokenId <= _tokenIds, "GreenHydrogenCredits: token does not exist");
        return _tokenVolumes[tokenId];
    }
    
    /**
     * @dev Returns the total number of tokens minted
     * @return The total count of tokens
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIds;
    }
    
    /**
     * @dev Override tokenURI to return blank string as specified
     * @param tokenId The ID of the token
     * @return An empty string
     */
    function tokenURI(uint256 tokenId) 
        public 
        view 
        virtual 
        override 
        returns (string memory) 
    {
        require(tokenId > 0 && tokenId <= _tokenIds, "GreenHydrogenCredits: token does not exist");
        return "";
    }
    
    /**
     * @dev Required override for AccessControl
     */
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
