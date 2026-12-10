// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title ResourceAudit
 * @notice On-chain anchor for MediSync Care's hospital bed & blood resource
 *         audit trail. This contract intentionally stores NOTHING but a
 *         32-byte hash per event - no patient data, no donor data, no
 *         hospital names. The application's own SHA-256 hash-chain (see
 *         server/services/blockchain/blockchainService.js) is the source
 *         of truth for what each hash represents; this contract exists
 *         only to give that chain an additional, independently-auditable
 *         anchor on a public/consortium blockchain when BLOCKCHAIN_MODE=onchain.
 *
 * Design notes:
 *  - recordEvent() is intentionally permission-gated (onlyAuthorized) so a
 *    hospital's backend service account is the only writer, preventing
 *    spam/forged entries from polluting the audit trail.
 *  - Nothing here is ever read by the application to decide business logic
 *    (bed allocation, blood approval, etc.) - the contract is a notarizing
 *    ledger only, never a source of application state.
 */
contract ResourceAudit {
    address public owner;
    mapping(address => bool) public authorizedWriters;

    struct EventRecord {
        bytes32 hash;
        address sender;
        uint256 timestamp;
    }

    EventRecord[] private events;

    event EventRecorded(bytes32 indexed hash, address indexed sender, uint256 timestamp, uint256 index);
    event WriterAuthorized(address indexed writer);
    event WriterRevoked(address indexed writer);

    modifier onlyOwner() {
        require(msg.sender == owner, "ResourceAudit: caller is not the owner");
        _;
    }

    modifier onlyAuthorized() {
        require(authorizedWriters[msg.sender] || msg.sender == owner, "ResourceAudit: caller is not authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedWriters[msg.sender] = true;
    }

    /// @notice Record one hash-chain block on-chain. Reverts if not authorized.
    function recordEvent(bytes32 hash) external onlyAuthorized {
        events.push(EventRecord({ hash: hash, sender: msg.sender, timestamp: block.timestamp }));
        emit EventRecorded(hash, msg.sender, block.timestamp, events.length - 1);
    }

    /// @notice Total number of events recorded on-chain.
    function eventCount() external view returns (uint256) {
        return events.length;
    }

    /// @notice Fetch a single recorded event by index.
    function getEvent(uint256 index) external view returns (bytes32 hash, address sender, uint256 timestamp) {
        require(index < events.length, "ResourceAudit: index out of range");
        EventRecord storage e = events[index];
        return (e.hash, e.sender, e.timestamp);
    }

    function authorizeWriter(address writer) external onlyOwner {
        authorizedWriters[writer] = true;
        emit WriterAuthorized(writer);
    }

    function revokeWriter(address writer) external onlyOwner {
        authorizedWriters[writer] = false;
        emit WriterRevoked(writer);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "ResourceAudit: new owner is the zero address");
        owner = newOwner;
    }
}
