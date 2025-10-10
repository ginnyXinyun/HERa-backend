#!/bin/bash

echo "Initializing npm and installing dependencies..."

npm init -y
npm install express cors dotenv @supabase/supabase-js crypto-js nanoid

echo "All backend dependencies installed!"
