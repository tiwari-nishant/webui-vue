#!/bin/bash

# Script to run session generation curl command 12 times
# Usage: ./run_session_generation.sh <bmc_ip> <bmc_passwd>

# Check if required arguments are provided
if [ $# -ne 2 ]; then
    echo "Usage: $0 <bmc_ip> <bmc_passwd>"
    echo "Example: $0 192.168.1.100 mypassword"
    exit 1
fi

bmc=$1
bmc_passwd=$2

echo "Starting session generation for BMC: $bmc"
echo "Running curl command 12 times..."
echo "----------------------------------------"

# Run the curl command 12 times
success_count=0
for i in {1..12}; do
    echo "Attempt $i of 12:"

    # Run curl and capture the HTTP status code
    # Using single quotes for the outer string and proper variable substitution
    response=$(curl -k -s -w "\n%{http_code}" -H "Content-Type: application/json" -X POST "https://${bmc}/login" -d '{"username":"admin","password":"'"${bmc_passwd}"'"}')

    # Extract HTTP status code (last line) and response body (everything else)
    http_code=$(echo "$response" | tail -n1)
    response_body=$(echo "$response" | sed '$d')

    echo "Response: $response_body"
    echo "HTTP Status Code: $http_code"

    # Check if the request was successful (HTTP 200-299)
    if [ "$http_code" -ge 200 ] && [ "$http_code" -lt 300 ]; then
        echo "✓ Success"
        ((success_count++))
    else
        echo "✗ Failed - HTTP $http_code"
        echo "Error: Request failed. Stopping execution."
        echo "Successful attempts: $success_count out of $i"
        exit 1
    fi

    echo "----------------------------------------"

    # Small delay between requests to avoid overwhelming the BMC
    sleep 0.5
done

echo "✓ Completed all 12 session generation attempts successfully"
echo "Total successful: $success_count out of 12"

