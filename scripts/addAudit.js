const hre = require("hardhat");
const crypto = require("crypto");

async function main() {
  const contractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

  const AuditLedger = await hre.ethers.getContractFactory("AuditLedger");
  const auditLedger = AuditLedger.attach(contractAddress);

  // Simulating audit_log.audit_id
  const auditId =
    "0x" +
    crypto.createHash("sha256")
      .update("audit-log-row-id-1")
      .digest("hex");

  // Simulating hash of DB snapshot
  const dataHash =
    "0x" +
    crypto.createHash("sha256")
      .update("elector_address_before_after")
      .digest("hex");

  console.log("Audit ID:", auditId);
  console.log("Data hash:", dataHash);

  // ✅ CORRECT function call (2 args)
  const tx = await auditLedger.anchorAudit(auditId, dataHash);

  console.log("Transaction sent, waiting...");
  const receipt = await tx.wait();

  console.log("✅ Transaction hash:", receipt.hash);
}

main().catch(console.error);
