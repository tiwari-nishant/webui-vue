#!/usr/bin/env bash
# Usage: ./poll_processor.sh <BMC_IP> <bmc_token>
# Fires the Redfish processor endpoint every second for 5 minutes (300 iterations).

set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <BMC_IP> <bmc_token>" >&2
  exit 1
fi

BMC_IP="$1"
bmc_token="$2"

INTERVAL=1        # seconds between requests
DURATION=300      # total seconds to run (5 minutes)
END=$(( $(date +%s) + DURATION ))

echo "Polling https://${BMC_IP}/redfish/v1/Systems/system"
echo "Every ${INTERVAL}s for ${DURATION}s. Press Ctrl+C to stop early."
echo "---"

count=0
while [[ $(date +%s) -lt $END ]]; do
  count=$(( count + 1 ))
  timestamp=$(date '+%Y-%m-%d %H:%M:%S')
  echo "[${timestamp}] Request #${count}"

  curl -k \
    -H "X-Auth-Token: ${bmc_token}" \
    -X GET \
    "https://${BMC_IP}/redfish/v1/Systems/system"

  echo ""   # newline after curl output

  # Sleep only if there is still time left
  if [[ $(date +%s) -lt $END ]]; then
    sleep "$INTERVAL"
  fi
done

echo "---"
echo "Done. Sent ${count} request(s) over ${DURATION}s."
