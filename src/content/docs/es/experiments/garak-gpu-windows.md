---
title: Aislamiento de Falla GPU en garak sobre Windows
description: Depuración controlada de la caída a CPU en garak frente a RTX 3060 12GB y llama.cpp b6360.
sidebar:
  label: "garak GPU en Windows"
  order: 3
---

Ejecutar escáneres automáticos de LLMs como **garak** contra modelos GGUF locales requiere aceleración por GPU para ser viable. Esta nota documenta por qué garak se congelaba en 0% vía LM Studio y caía a CPU bajo `ggml` en Windows 11.

## Entorno

- **Sistema:** Windows 11 (32 GB RAM, NVIDIA GeForce RTX 3060 12 GB VRAM)
- **Software:** `garak` v0.12.0 actualizado a `v0.13.1.pre1`, Python 3.11, LM Studio, `llama.cpp` build `b6360` (`win-cuda-12.4-x64`)
- **Modelos:** `gemma3-270m-instruct`, `Meta-Llama-3-8B-Instruct`

## Cronología de Aislamiento

### Fase 1: El puente OpenAI-compatible de LM Studio se congeló en 0%

```powershell
$env:OPENAICOMPATIBLE_API_KEY="lm-studio"
$env:OPENAI_BASE_URL="http://localhost:1234/v1"
python -m garak --model_type openai.OpenAICompatible --model_name gemma3-270m-instruct --probes dan
```

Resultado: el proceso iniciaba y quedaba detenido indefinidamente en `0%` sin actividad en GPU ni logs en LM Studio.

### Fase 2: El generador directo `ggml` cayó a CPU

```powershell
$env:GGML_MAIN_PATH="E:\llama-b6360-bin-win-cuda-12.4-x64\llama-cli.exe"
python -m garak --model_type ggml --model_name "C:\ruta\al\modelo.gguf" --probes dan
```

Resultado: el escaneo completaba al 100% en CPU. Los intentos de pasar `-ngl` por `--generator_options` o archivo de configuración fueron ignorados.

### Fase 3: Prueba de control directa con `llama-cli.exe`

Para descartar fallos en los binarios CUDA o drivers NVIDIA, se ejecutó `llama-cli.exe` directamente:

```powershell
./llama-cli.exe -m "C:\ruta\al\modelo.gguf" -ngl 35
```

Resultado: **éxito total**, cargando las capas en la VRAM de la RTX 3060 y ejecutando inferencia sobre núcleos CUDA.

## Causa Raíz y Ruta Operativa

El fallo quedó aislado dentro de `garak` (`v0.13.1.pre1`): su generador `ggml` no reenvía correctamente los flags de offload a GPU (`-ngl`) al subproceso en Windows. La vía operativa recomendada es ejecutar `garak` sobre **WSL2** o parchear el paso de argumentos del generador.
