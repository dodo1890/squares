const horizontalEdgeDetection = function ({ dimensions }, leftEdge) {
    const leftSide = dimensions.x + dimensions.width;
    return leftSide >= leftEdge || dimensions.x <= 0;
};

const verticalEdgeDetection = function ({ dimensions }, bottomEdge) {
    const squareBottom = dimensions.y + dimensions.height;
    return squareBottom >= bottomEdge || dimensions.y <= 0;
};

const isCollided = function (overlap1, overlap2) {
    return overlap1 > 0 || overlap2 > 0;
};

const getCollisionDirection = function (rec1, rec2) {
    const { x: x1, y: y1, width: width1, height: height1 } = rec1;
    const { x: x2, y: y2, width: width2, height: height2 } = rec2;

    const x1end = x1 + width1;
    const x2end = x2 + width2;
    const y1end = y1 + height1;
    const y2end = y2 + height2;

    const xOverlap = Math.min(x1end, x2end) - Math.max(x1, x2);
    const yOverlap = Math.min(y1end, y2end) - Math.max(y1, y2);

    if (xOverlap <= 0 || yOverlap <= 0) {
        return { collided: false, direction: null };
    }

    if (xOverlap < yOverlap) {
        return { collided: true, direction: "horizontal" };
    }

    if (yOverlap < xOverlap) {
        return { collided: true, direction: "vertical" };
    }

    return { collided: true, direction: "both" };
};

module.exports = {
    horizontalEdgeDetection,
    verticalEdgeDetection,
    getCollisionDirection,
};
