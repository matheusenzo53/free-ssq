#!/bin/bash

# Script para iniciar o backend de pagamentos

echo "🚀 Iniciando servidor backend..."
echo ""
echo "Servidor rodará na porta 3001"
echo "Pressione Ctrl+C para parar"
echo ""

cd src/backend
node server.js
