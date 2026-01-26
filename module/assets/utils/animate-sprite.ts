type Args = {
    src: string;
    frameWidth: number;
    frameHeight: number;
    fps: number;
    loop: boolean;
    onFinished?: () => void;
};

export function drawSprite(args: Args) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    const image = new Image();

    canvas.width = args.frameWidth;
    canvas.height = args.frameHeight;

    let frame = 0;
    let lastTime = 0;
    let finished = false;

    image.src = args.src;

    const start = () => {
        requestAnimationFrame(loop);
    };

    const loop = (time: number) => {
        if (!image.complete) {
            requestAnimationFrame(loop);
            return;
        }

        const delta = time - lastTime;
        if (delta < 1000 / args.fps) {
            requestAnimationFrame(loop);
            return;
        }

        lastTime = time;

        const columns = Math.floor(image.width / args.frameWidth);
        const maxFrames = Math.floor(image.width / args.frameWidth);

        const sx = (frame % columns) * args.frameWidth;
        const sy = 0;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(
            image,
            sx,
            sy,
            args.frameWidth,
            args.frameHeight,
            0,
            0,
            args.frameWidth,
            args.frameHeight
        );

        frame++;

        if (frame >= maxFrames) {
            if (args.loop) {
                frame = 0;
            } else {
                if (!finished) {
                    finished = true;
                    args.onFinished?.();
                }
                return;
            }
        }

        requestAnimationFrame(loop);
    };

    return { canvas, start };
}
