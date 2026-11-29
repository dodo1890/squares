const r = require("raylib");
const s = require("./square");
const p = require("./player");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const WIDTH = 816;
    const HEIGHT = 512;
    const FPS = 120;

    const square1 = s.create(0, 0, 64, 64, r.RED, { x: 512, y: 512 });

    const square2 = s.create(400, 100, 64, 64, r.GREEN, {
        x: 256,
        y: 256,
    });

    const square3 = s.create(600, 200, 64, 64, r.BLUE, { x: 256, y: 256 });

    const player = p.create(0, 0, 64, 64, r.BLACK, { x: 400, y: 400 });

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "SQUARE1");
    r.SetTargetFPS(FPS);

    const world = {
        screen: { WIDTH, HEIGHT, FPS },
        square1,
        square2,
        square3,
        player,
    };
    return world;
};

const update = function (world) {
    const dt = r.GetFrameTime();

    s.bounceEachOther(world.square1, world.square2);
    s.bounceEachOther(world.square1, world.square3);
    s.bounceEachOther(world.square2, world.square3);

    s.update(world.square1, world.screen, dt);
    s.update(world.square2, world.screen, dt);
    s.update(world.square3, world.screen, dt);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    s.draw(world.square1);
    s.draw(world.square2);
    s.draw(world.square3);
    p.draw(world.player);
    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
