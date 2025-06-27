import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ethers } from "ethers";
import Safe, { EthersAdapter } from "@safe-global/protocol-kit";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { InjectedConnector } from "wagmi/connectors/injected";

export default function SafeOwnerManager() {
  const [owners, setOwners] = useState<string[]>([]);
  const [newOwner, setNewOwner] = useState<string>("");
  const [removedOwner, setRemovedOwner] = useState<string>("");
  const [threshold, setThreshold] = useState<number>(2);
  const [safeSdk, setSafeSdk] = useState<Safe | null>(null);

  const { address, isConnected } = useAccount();
  const { connect } = useConnect({ connector: new InjectedConnector() });
  const { disconnect } = useDisconnect();

  const SAFE_ADDRESS = "0xfF501B324DC6d78dC9F983f140B9211c3EdB4dc7";

  useEffect(() => {
    const initSafe = async () => {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const ethAdapter = new EthersAdapter({ ethers, signerOrProvider: signer });
      const safe = await Safe.create({ ethAdapter, safeAddress: SAFE_ADDRESS });
      setSafeSdk(safe);

      const currentOwners = await safe.getOwners();
      const currentThreshold = await safe.getThreshold();
      setOwners(currentOwners);
      setThreshold(currentThreshold);
    };

    if (isConnected) initSafe();
  }, [isConnected]);

  const handleAddOwner = async () => {
    if (!safeSdk || !newOwner) return;
    const tx = await safeSdk.getAddOwnerTx({ ownerAddress: newOwner, threshold });
    const txResponse = await safeSdk.executeTransaction(tx);
    await txResponse.transactionResponse?.wait();
    setNewOwner("");
    const updatedOwners = await safeSdk.getOwners();
    setOwners(updatedOwners);
  };

  const handleRemoveOwner = async () => {
    if (!safeSdk || !removedOwner) return;
    const tx = await safeSdk.getRemoveOwnerTx({ ownerAddress: removedOwner, threshold });
    const txResponse = await safeSdk.executeTransaction(tx);
    await txResponse.transactionResponse?.wait();
    setRemovedOwner("");
    const updatedOwners = await safeSdk.getOwners();
    setOwners(updatedOwners);
  };

  return (
    <div className="grid gap-6 max-w-2xl mx-auto p-4">
      <Card>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-bold">Safe Owners</h2>
          <ul className="list-disc pl-5 space-y-1">
            {owners.map((owner, idx) => (
              <li key={idx} className="text-sm break-all">{owner}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4">
          <h3 className="text-lg font-semibold">Add New Owner</h3>
          <Input
            placeholder="0x..."
            value={newOwner}
            onChange={(e) => setNewOwner(e.target.value)}
          />
          <Button onClick={handleAddOwner} disabled={!isConnected}>Add Owner</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4">
          <h3 className="text-lg font-semibold">Remove Owner</h3>
          <Input
            placeholder="0x..."
            value={removedOwner}
            onChange={(e) => setRemovedOwner(e.target.value)}
          />
          <Button variant="destructive" onClick={handleRemoveOwner} disabled={!isConnected}>
            Remove Owner
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4">
          <h3 className="text-lg font-semibold">Set Threshold</h3>
          <Input
            type="number"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
          />
          <p className="text-sm">Threshold to apply to new owner config.</p>
        </CardContent>
      </Card>

      <div className="flex justify-center gap-4">
        {!isConnected ? (
          <Button onClick={() => connect()}>Connect Wallet</Button>
        ) : (
          <Button variant="secondary" onClick={() => disconnect()}>Disconnect</Button>
        )}
      </div>
    </div>
  );
}
