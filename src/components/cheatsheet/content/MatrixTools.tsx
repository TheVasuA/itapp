"use client";

import { useMemo, useState } from "react";

const IDENTITY = [1, 0, 0, 1, 0, 0];

function toMatrix(text: string): number[] {
  const nums = String(text)
    .split(" ")
    .filter((v) => v !== "")
    .map(Number);
  if (nums.length !== 6 || nums.some((n) => Number.isNaN(n))) return IDENTITY;
  return nums;
}

function applyTransform(p: number[], m: number[]) {
  const xt = p[0] * m[0] + p[1] * m[2] + m[4];
  const yt = p[0] * m[1] + p[1] * m[3] + m[5];
  return [xt, yt];
}

function multiply(m1: number[], m2: number[]) {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

/* The matrix transform helper of the Tools page. Split out of the route so
   app/tools/page.tsx can stay a Server Component and export metadata. */

export default function MatrixTools() {
  const [x, setX] = useState("0");
  const [y, setY] = useState("0");
  const [matrix1, setMatrix1] = useState("1 0 0 1 0 0");
  const [mul1, setMul1] = useState("1 0 0 1 0 0");
  const [mul2, setMul2] = useState("1 0 0 1 0 0");

  const out1 = useMemo(() => {
    const px = Number(x) || 0;
    const py = Number(y) || 0;
    return applyTransform([px, py], toMatrix(matrix1)).join(" ");
  }, [x, y, matrix1]);

  const outMul = useMemo(
    () => multiply(toMatrix(mul1), toMatrix(mul2)).join(" "),
    [mul1, mul2]
  );

  return (
    <section id="tools">
      <section id="tools-transforms">
        <h2>Transforms</h2>
        <div className="snippet span-7">
          <h2>Matrix transforms</h2>
          <div className="matrix">
            <div className="codeblock">
              (
              <input
                id="x"
                size={5}
                type="text"
                placeholder="0"
                aria-label="Point x"
                value={x}
                onChange={(e) => setX(e.target.value)}
              />{" "}
              <input
                id="y"
                size={5}
                type="text"
                placeholder="0"
                aria-label="Point y"
                value={y}
                onChange={(e) => setY(e.target.value)}
              />
              ) x (
              <input
                id="matrix-1"
                type="text"
                placeholder="1 0 0 1 0 0"
                aria-label="Matrix"
                value={matrix1}
                onChange={(e) => setMatrix1(e.target.value)}
              />
              ) = (<label id="out-1">{out1}</label>)
            </div>
            <div className="codeblock">
              (
              <input
                id="matrix-mul-1"
                type="text"
                placeholder="1 0 0 1 0 0"
                aria-label="First matrix"
                value={mul1}
                onChange={(e) => setMul1(e.target.value)}
              />
              ) x (
              <input
                id="matrix-mul-2"
                type="text"
                placeholder="1 0 0 1 0 0"
                aria-label="Second matrix"
                value={mul2}
                onChange={(e) => setMul2(e.target.value)}
              />
              ) = (<label id="out-mul">{outMul}</label>)
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
