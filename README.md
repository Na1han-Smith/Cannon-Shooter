# Cannon Shooter -- Rust WebAssembly Widget
This project is a simple physics-based cannon game built using Rust
compiled to WebAssembly with a React frontend.

The core game logic runs in Rust and is exposed to JavaScript using
wasm-bindgen. The React interface displays the game state and allows
the user to control the cannon.
------------------------------------------------------------------------

# Features
You must hit the target to increase your score. Use sliders to control cannon angle and power, then press fire to fire cannon ball.
-   Cannon that fires projectiles using physics simulation
-   Adjustable angle and power
-   Gravity-based projectile motion
-   Random target spawning
-   Collision detection
-   Score tracking
-   Explosion animation when firing
-   React-based UI

The physics calculations use the nalgebra crate for vector math.
------------------------------------------------------------------------

# Technologies Used

## Rust

-   wasm-bindgen
-   nalgebra
-   console_error_panic_hook

## Frontend

-   React
-   TypeScript
-   Vite

------------------------------------------------------------------------

# Project Structure

    src/
     ├── components/
     │    ├── GameLayer.tsx      # Renders cannon, projectile, target
     │    ├── ControlsLayer.tsx  # Angle/power controls and fire button
     │    └── HUDLayer.tsx       # Score display
     │
     ├── assets/                 # Images used in the game
     │
     ├── App.tsx                 # Main React application
     └── main.tsx                # React entry point

    wasm-crate/
     ├── src/lib.rs              # Rust game logic
     ├── Cargo.toml              # Rust dependencies
     └── pkg/                    # Generated wasm package


------------------------------------------------------------------------

# How to Run the Project

### 1. Install Rust

If Rust is not installed:

https://rustup.rs

------------------------------------------------------------------------

### 2. Install wasm-pack

    cargo install wasm-pack

------------------------------------------------------------------------

### 3. Build the Rust WebAssembly module

Navigate to the Rust crate:

    cd wasm-crate

Build the wasm package:

    wasm-pack build --target web --out-dir ../src/wasm_pkg

------------------------------------------------------------------------

### 4. Install frontend dependencies

From the project root:

    npm install

------------------------------------------------------------------------

### 5. Run the development server

    npm run dev

Then open the browser at:

    http://localhost:5173

------------------------------------------------------------------------

# Author

Nathan Smith - 46725915

COSC473: Decentralised Applications on the Web

Assignment 1: WASM Widget
