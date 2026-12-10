const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('ResourceAudit', function () {
  async function deployFixture() {
    const [owner, writer, stranger] = await ethers.getSigners();
    const ResourceAudit = await ethers.getContractFactory('ResourceAudit');
    const contract = await ResourceAudit.deploy();
    await contract.waitForDeployment();
    return { contract, owner, writer, stranger };
  }

  it('allows the owner to record an event', async function () {
    const { contract, owner } = await deployFixture();
    const hash = ethers.keccak256(ethers.toUtf8Bytes('event-1'));

    await expect(contract.recordEvent(hash))
      .to.emit(contract, 'EventRecorded');

    expect(await contract.eventCount()).to.equal(1);
    const [storedHash, sender] = await contract.getEvent(0);
    expect(storedHash).to.equal(hash);
    expect(sender).to.equal(owner.address);
  });

  it('rejects events from unauthorized callers', async function () {
    const { contract, stranger } = await deployFixture();
    const hash = ethers.keccak256(ethers.toUtf8Bytes('event-2'));
    await expect(contract.connect(stranger).recordEvent(hash)).to.be.revertedWith(
      'ResourceAudit: caller is not authorized'
    );
  });

  it('allows the owner to authorize a new writer', async function () {
    const { contract, writer } = await deployFixture();
    const hash = ethers.keccak256(ethers.toUtf8Bytes('event-3'));

    await contract.authorizeWriter(writer.address);
    await expect(contract.connect(writer).recordEvent(hash)).to.emit(contract, 'EventRecorded');
  });

  it('allows the owner to revoke a writer', async function () {
    const { contract, writer } = await deployFixture();
    await contract.authorizeWriter(writer.address);
    await contract.revokeWriter(writer.address);

    const hash = ethers.keccak256(ethers.toUtf8Bytes('event-4'));
    await expect(contract.connect(writer).recordEvent(hash)).to.be.revertedWith(
      'ResourceAudit: caller is not authorized'
    );
  });

  it('reverts when fetching an out-of-range event', async function () {
    const { contract } = await deployFixture();
    await expect(contract.getEvent(0)).to.be.revertedWith('ResourceAudit: index out of range');
  });
});
