#!/usr/bin/env bash

SAFE_ADDRESS=0xfF501B324DC6d78dC9F983f140B9211c3EdB4dc7

# Owners to remove
REMOVE_OWNERS=(
  0x9F87C1aCaF3Afc6a5557c58284D9F8609470b571
  0x8712128BEA09C9687Df05A5D692F3750F8086C81
  0x80F59C1D46EFC1Bb18F0AaEc132b77266f00Be9a
  0x9F7dfAb2222A473284205cdDF08a677726d786A0
)

# Owners to add
ADD_OWNERS=(
  0x67eDEAD22A42E01b1dCf62A3dac9413125151e54
  0x78bd1881a0770542032F813627d342Bf120cE491
  0x8a46C680C802D57Ff7466E4A9975f39b33556eD7
  0x8011bcEc00a88f3E9389d470783447030E759f37  
)

# New threshold
NEW_THRESHOLD=2

# Remove old owners
for OWNER in "${REMOVE_OWNERS[@]}"; do
  echo "Removing owner: $OWNER"
  safe-cli owner remove     --safe-address $SAFE_ADDRESS     --owner-address $OWNER     --threshold $NEW_THRESHOLD
done

# Add new owners
for OWNER in "${ADD_OWNERS[@]}"; do
  echo "Adding owner: $OWNER"
  safe-cli owner add     --safe-address $SAFE_ADDRESS     --owner-address $OWNER     --threshold $NEW_THRESHOLD
done
