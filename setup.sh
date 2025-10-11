#!/bin/bash

echo "Initializing npm and installing dependencies..."

npm init -y
npm install express cors dotenv @supabase/supabase-js crypto-js nanoid
npm install -D typescript ts-node-dev @types/node @types/express

echo "All backend dependencies installed!"
