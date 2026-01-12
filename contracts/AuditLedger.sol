// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract AuditLedger {

    struct AuditAnchor {
        bytes32 auditId;
        bytes32 dataHash;
        uint256 timestamp;
    }

    AuditAnchor[] public anchors;

    event AuditAnchored(
        bytes32 indexed auditId,
        bytes32 dataHash,
        uint256 timestamp
    );

    function anchorAudit(bytes32 auditId, bytes32 dataHash) external {
        anchors.push(
            AuditAnchor(auditId, dataHash, block.timestamp)
        );

        emit AuditAnchored(auditId, dataHash, block.timestamp);
    }

    function getAnchorCount() external view returns (uint256) {
        return anchors.length;
    }
}

