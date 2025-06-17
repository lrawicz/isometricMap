import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawSelection(entity: DynamicObject) {
    let length = entity.size.length
    const options: universalDrawOptions = {
        position: { x: 0, y: 0, z: entity.position.z },
        sprite: "base",
        flip: false,
        reEscale: false,
    }

    if (["SE", "SW"].includes(entity.orientation)) {
        let center = getCenter(entity.size.length, entity.size.width);

        if (entity.orientation === "SE") {
            options.position.x = entity.position.x + center.row;
            options.position.y = entity.position.y + center.col;
        } else if (entity.orientation === "SW") {
            options.position.x = entity.position.x + center.col;
            options.position.y = entity.position.y + center.row;
        }
        options.sprite = "INDS"
        options.position.superZ = 1
        universalDraw(entity, options)
        options.position.superZ = 0
        let lastX = 0;
        for (let index = 0; index < entity.size.length; index++) {

            if (entity.orientation === "SE") {
                options.position.x = entity.position.x + index;
                options.position.y = entity.position.y;
            } else if (entity.orientation === "SW") {
                options.position.x = entity.position.x;
                options.position.y = entity.position.y + index;
            }

            options.sprite = "lineaNE";
            universalDraw(entity, options);



            lastX = index;
        }

        let lastY = 0
        for (let j = 0; j < entity.size.width; j++) {
            options.sprite = "lineaNW"
            options.position.x = entity.position.x
            options.position.y = entity.position.y + j
            universalDraw(entity, options)

            options.sprite = "lineaSE";
            if (entity.orientation === "SE") {
                options.position.x = entity.position.x + lastX;
                options.position.y = entity.position.y + j;
            } else if (entity.orientation === "SW") {
                options.position.x = entity.position.x + j;
                options.position.y = entity.position.y + lastX;
            }
            universalDraw(entity, options);

            lastY = j

        }

        for (let m = 0; m < entity.size.length; m++) {

            if (entity.orientation === "SE") {
                options.position.x = entity.position.x + m;
                options.position.y = entity.position.y + lastY;
            } else if (entity.orientation === "SW") {
                options.position.x = entity.position.x + lastY;
                options.position.y = entity.position.y + m;
            }

            options.sprite = "lineaSW";
            universalDraw(entity, options);

        }

    }

    if (["NE", "NW"].includes(entity.orientation)) {

        options.sprite = "lineaNW"
        options.position.x = entity.position.x
        options.position.y = entity.position.y
        universalDraw(entity, options)

        let lastIndex = 0;
        for (let index = 0; index < entity.size.length; index++) {

            if (entity.orientation === "NW") {
                options.position.x = entity.position.x + index;
                options.position.y = entity.position.y;
            } else if (entity.orientation === "NE") {
                options.position.x = entity.position.x;
                options.position.y = entity.position.y + index;
            }

            options.sprite = "lineaSW";
            universalDraw(entity, options);

            options.sprite = "lineaNE";
            universalDraw(entity, options);

            lastIndex = index;
        }

        options.sprite = "lineaSE";
        if (entity.orientation === "NW") {
            options.position.x = entity.position.x + lastIndex;
            options.position.y = entity.position.y;
        } else if (entity.orientation === "NE") {
            options.position.x = entity.position.x;
            options.position.y = entity.position.y + lastIndex;
        }
        universalDraw(entity, options);

        let center = getCenter(entity.size.length, entity.size.width);

        if (entity.orientation === "NW") {
            options.position.x = entity.position.x + center.row;
            options.position.y = entity.position.y + center.col;
        } else if (entity.orientation === "NE") {
            options.position.x = entity.position.x + center.col;
            options.position.y = entity.position.y + center.row;
        }
        options.sprite = "INDS";
        options.position.superZ = 1
        universalDraw(entity, options);
    }
}

function getCenter(height: number, width: number): { row: number; col: number } {
    if (height < 1 || width < 1) {
        return { row: 0, col: 0 };
    }

    const row = Math.floor(height / 2);
    const col = Math.floor(width / 2);

    return { row, col };
}