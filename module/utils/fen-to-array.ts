type PiecePosition = {
    piece: string;
    position: string;
};

export function fenToArray(fen: string): PiecePosition[] {
    const [board] = fen.split(" ");
    const rows = board.split("/");

    const result: PiecePosition[] = [];

    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];

    rows.forEach((row, rowIndex) => {
        let col = 0;
        const rank = 8 - rowIndex;

        for (const char of row) {
            if (!isNaN(Number(char))) {
                col += Number(char);
            } else {
                const color = char === char.toUpperCase() ? "w" : "b";
                const piece = char.toLowerCase();

                let type = "";
                switch (piece) {
                    case "p": type = "p"; break;
                    case "r": type = "r"; break;
                    case "n": type = "n"; break;
                    case "b": type = "b"; break;
                    case "q": type = "q"; break;
                    case "k": type = "k"; break;
                }

                const position = files[col] + rank;

                result.push({
                    piece: color + type,
                    position
                });

                col++;
            }
        }
    });

    return result;
}
