// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Proxy - A Gnosis-compatible proxy contract delegating calls to a master copy.
contract Proxy {
    address internal masterCopy;

    constructor(address _masterCopy) {
        require(_masterCopy != address(0), "Invalid master copy address");
        masterCopy = _masterCopy;
    }

    fallback() external payable {
        assembly {
            let _masterCopy := and(sload(0), 0xffffffffffffffffffffffffffffffffffffffff)
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), _masterCopy, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            if iszero(result) {
                revert(0, returndatasize())
            }
            return(0, returndatasize())
        }
    }

    receive() external payable {}
}
