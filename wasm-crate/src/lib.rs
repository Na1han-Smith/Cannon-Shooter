use nalgebra::{distance, Point2, Rotation2, Vector2};
use wasm_bindgen::prelude::*;

const WORLD_WIDTH: f64 = 2550.0;
const WORLD_HEIGHT: f64 = 1440.0;
const CANNON_PIVOT_X: f64 = 500.0;
const CANNON_PIVOT_Y: f64 = 950.0;
const BARREL_TIP_OFFSET_X: f64 = 150.0;
const BARREL_TIP_OFFSET_Y: f64 = -50.0;
const GRAVITY_Y: f64 = 500.0;
const DEFAULT_ANGLE_DEG: f64 = 30.0;
const DEFAULT_POWER: f64 = 1000.0;
const PROJECTILE_RADIUS: f64 = 22.0;
const TARGET_RADIUS: f64 = 60.0;
#[derive(Clone)]
struct Projectile {
    position: Point2<f64>,
    velocity: Vector2<f64>,
}

#[derive(Clone)]
struct Target {
    center: Point2<f64>,
    radius: f64,
}

#[wasm_bindgen]
pub struct Game {
    angle_deg: f64,
    power: f64,
    projectile: Option<Projectile>,
    target: Target,
    score: u32,
}

fn launch_direction(angle_deg: f64) -> Vector2<f64> {
    let angle_rad = angle_deg.to_radians();
    let rotation = Rotation2::new(-angle_rad);
    rotation * Vector2::new(1.0, 0.0)
}

fn barrel_tip(angle_deg: f64) -> Point2<f64> {
    let pivot = Point2::new(CANNON_PIVOT_X, CANNON_PIVOT_Y);
    let angle_rad = angle_deg.to_radians();
    let rotation = Rotation2::new(-angle_rad);
    let local_tip_offset = Vector2::new(BARREL_TIP_OFFSET_X, BARREL_TIP_OFFSET_Y);
    pivot + rotation * local_tip_offset
}

fn initial_velocity(angle_deg: f64, power: f64) -> Vector2<f64> {
    launch_direction(angle_deg) * power
}

fn step_projectile(position: &mut Point2<f64>, velocity: &mut Vector2<f64>, dt: f64) {
    let gravity = Vector2::new(0.0, GRAVITY_Y);
    *velocity += gravity * dt;
    *position += *velocity * dt;
}

fn random_range(min: f64, max: f64) -> f64 {
    min + js_sys::Math::random() * (max - min)
}

fn spawn_target() -> Target {
    let x = random_range(WORLD_WIDTH * 0.65, WORLD_WIDTH * 0.92);
    let y = random_range(WORLD_HEIGHT * 0.25, WORLD_HEIGHT * 0.75);

    Target {
        center: Point2::new(x, y),
        radius: TARGET_RADIUS,
    }
}

#[wasm_bindgen]
impl Game {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Game {
        console_error_panic_hook::set_once();

        Game {
            angle_deg: DEFAULT_ANGLE_DEG,
            power: DEFAULT_POWER,
            projectile: None,
            target: spawn_target(),
            score: 0,
        }
    }

    pub fn score(&self) -> u32 {
        self.score
    }

    pub fn fire(&mut self) {
        if self.projectile.is_some() {
            return;
        }

        let start = barrel_tip(self.angle_deg);
        let velocity = initial_velocity(self.angle_deg, self.power);

        self.projectile = Some(Projectile {
            position: start,
            velocity,
        });
    }

    pub fn update(&mut self, dt: f64) {
        if let Some(projectile) = &mut self.projectile {
            step_projectile(&mut projectile.position, &mut projectile.velocity, dt);

            if distance(&projectile.position, &self.target.center)
                <= PROJECTILE_RADIUS + self.target.radius
            {
                self.score += 1;
                self.projectile = None;
                self.target = spawn_target();
                return;
            }

            let x = projectile.position.x;
            let y = projectile.position.y;

            let out_of_bounds =
                x < 0.0 || x > WORLD_WIDTH || y < 0.0 || y > WORLD_HEIGHT;

            if out_of_bounds {
                self.projectile = None;
            }
        }
    }

    pub fn projectile_active(&self) -> bool {
        self.projectile.is_some()
    }

    pub fn projectile_x(&self) -> f64 {
        self.projectile
            .as_ref()
            .map(|p| p.position.x)
            .unwrap_or(-9999.0)
    }

    pub fn projectile_y(&self) -> f64 {
        self.projectile
            .as_ref()
            .map(|p| p.position.y)
            .unwrap_or(-9999.0)
    }

    pub fn target_x(&self) -> f64 {
        self.target.center.x
    }

    pub fn target_y(&self) -> f64 {
        self.target.center.y
    }

    pub fn target_radius(&self) -> f64 {
        self.target.radius
    }

    pub fn angle(&self) -> f64 {
        self.angle_deg
    }

    pub fn power(&self) -> f64 {
        self.power
    }

    pub fn set_angle(&mut self, angle_deg: f64) {
        self.angle_deg = angle_deg.clamp(10.0, 80.0);
    }

    pub fn set_power(&mut self, power: f64) {
        self.power = power.clamp(400.0, 2000.0);
    }

    pub fn barrel_tip_x(&self) -> f64 {
        barrel_tip(self.angle_deg).x
    }

    pub fn barrel_tip_y(&self) -> f64 {
        barrel_tip(self.angle_deg).y
    }
}