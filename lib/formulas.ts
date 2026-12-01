export type Formula = {
  id: string;
  name: string;
  tex: string;
  /** true = printed in the AQA A-level Maths (7357) formulae booklet */
  booklet: boolean;
  tip?: string;
};

export type Section = {
  id: string;
  title: string;
  strand: "Pure" | "Statistics" | "Mechanics";
  formulas: Formula[];
};

const t = String.raw;

export const sections: Section[] = [
  {
    id: "algebra",
    title: "Algebra and functions",
    strand: "Pure",
    formulas: [
      {
        id: "quadratic-formula",
        name: "Quadratic formula",
        tex: t`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
        booklet: false,
        tip: "Check the discriminant first. If it's negative there are no real roots, so you can stop there.",
      },
      {
        id: "discriminant",
        name: "Discriminant",
        tex: t`b^2 - 4ac \;\begin{cases} > 0 & \text{two distinct real roots} \\ = 0 & \text{one repeated root} \\ < 0 & \text{no real roots} \end{cases}`,
        booklet: false,
      },
      {
        id: "laws-of-indices",
        name: "Laws of indices",
        tex: t`\begin{gathered} a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \\ (a^m)^n = a^{mn} \qquad a^0 = 1 \\ a^{-n} = \frac{1}{a^n} \qquad a^{\frac{1}{n}} = \sqrt[n]{a} \end{gathered}`,
        booklet: false,
      },
      {
        id: "logarithm-definition",
        name: "Definition of a logarithm",
        tex: t`y = a^x \iff x = \log_a y`,
        booklet: false,
      },
      {
        id: "laws-of-logs",
        name: "Laws of logarithms",
        tex: t`\begin{gathered} \log_a x + \log_a y = \log_a (xy) \\ \log_a x - \log_a y = \log_a\!\left(\frac{x}{y}\right) \\ k \log_a x = \log_a\!\left(x^k\right) \end{gathered}`,
        booklet: false,
        tip: "log(x + y) is not log x + log y. A classic exam slip.",
      },
      {
        id: "change-of-base",
        name: "Change of base",
        tex: t`\log_a x = \frac{\log_b x}{\log_b a}`,
        booklet: false,
      },
      {
        id: "exponential-base-e",
        name: "Writing aˣ with base e",
        tex: t`a^x = e^{x \ln a}`,
        booklet: false,
      },
    ],
  },
  {
    id: "coordinate-geometry",
    title: "Coordinate geometry",
    strand: "Pure",
    formulas: [
      {
        id: "gradient",
        name: "Gradient between two points",
        tex: t`m = \frac{y_2 - y_1}{x_2 - x_1}`,
        booklet: false,
      },
      {
        id: "straight-line",
        name: "Equation of a straight line",
        tex: t`y - y_1 = m(x - x_1)`,
        booklet: false,
      },
      {
        id: "perpendicular-gradients",
        name: "Perpendicular lines",
        tex: t`m_1 m_2 = -1`,
        booklet: false,
      },
      {
        id: "circle",
        name: "Equation of a circle",
        tex: t`(x - a)^2 + (y - b)^2 = r^2 \qquad \text{centre } (a, b),\ \text{radius } r`,
        booklet: false,
        tip: "Given the expanded form, complete the square on x and on y to find the centre and radius.",
      },
    ],
  },
  {
    id: "sequences-series",
    title: "Sequences and series",
    strand: "Pure",
    formulas: [
      {
        id: "arithmetic-nth-term",
        name: "Arithmetic sequence: nth term",
        tex: t`u_n = a + (n - 1)d`,
        booklet: false,
      },
      {
        id: "arithmetic-series",
        name: "Arithmetic series: sum",
        tex: t`S_n = \tfrac{1}{2}n(a + l) = \tfrac{1}{2}n\left[2a + (n - 1)d\right]`,
        booklet: true,
      },
      {
        id: "geometric-nth-term",
        name: "Geometric sequence: nth term",
        tex: t`u_n = ar^{n-1}`,
        booklet: false,
      },
      {
        id: "geometric-series",
        name: "Geometric series: sum",
        tex: t`S_n = \frac{a(1 - r^n)}{1 - r}`,
        booklet: true,
      },
      {
        id: "sum-to-infinity",
        name: "Geometric series: sum to infinity",
        tex: t`S_\infty = \frac{a}{1 - r} \qquad \text{for } |r| < 1`,
        booklet: true,
        tip: "Only converges when |r| < 1, so state the condition in your answer.",
      },
      {
        id: "binomial-natural",
        name: "Binomial expansion (n a positive integer)",
        tex: t`\begin{gathered} (a + b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \dots \\ \dots + \binom{n}{r}a^{n-r}b^r + \dots + b^n \\ \binom{n}{r} = {}^nC_r = \frac{n!}{r!\,(n - r)!} \end{gathered}`,
        booklet: true,
      },
      {
        id: "binomial-general",
        name: "Binomial expansion (any rational n)",
        tex: t`\begin{gathered} (1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \dots \\ \dots + \frac{n(n - 1)\cdots(n - r + 1)}{r!}x^r + \dots \qquad |x| < 1 \end{gathered}`,
        booklet: true,
        tip: "For (a + bx)ⁿ, take aⁿ out as a factor first. The expansion is then valid for |bx/a| < 1.",
      },
    ],
  },
  {
    id: "trigonometry",
    title: "Trigonometry",
    strand: "Pure",
    formulas: [
      {
        id: "pythagorean-identity",
        name: "Pythagorean identity",
        tex: t`\sin^2\theta + \cos^2\theta = 1`,
        booklet: false,
      },
      {
        id: "sec-cosec-identities",
        name: "Identities with sec and cosec",
        tex: t`\begin{gathered} 1 + \tan^2\theta = \sec^2\theta \\ 1 + \cot^2\theta = \operatorname{cosec}^2\theta \end{gathered}`,
        booklet: false,
        tip: "Forgotten these? Divide sin²θ + cos²θ = 1 by cos²θ or by sin²θ.",
      },
      {
        id: "compound-angles",
        name: "Compound angle formulae",
        tex: t`\begin{gathered} \sin(A \pm B) = \sin A \cos B \pm \cos A \sin B \\ \cos(A \pm B) = \cos A \cos B \mp \sin A \sin B \\ \tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A \tan B} \end{gathered}`,
        booklet: true,
      },
      {
        id: "double-angles",
        name: "Double angle formulae",
        tex: t`\begin{gathered} \sin 2A = 2 \sin A \cos A \\ \cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A \\ \tan 2A = \frac{2\tan A}{1 - \tan^2 A} \end{gathered}`,
        booklet: false,
        tip: "Not in the booklet, but you can rebuild them by putting B = A in the compound angle formulae, which are in the booklet.",
      },
      {
        id: "r-formula",
        name: "Harmonic form (R formula)",
        tex: t`a\sin\theta + b\cos\theta = R\sin(\theta + \alpha), \qquad R = \sqrt{a^2 + b^2}, \quad \tan\alpha = \frac{b}{a}`,
        booklet: false,
      },
      {
        id: "small-angles",
        name: "Small angle approximations",
        tex: t`\sin\theta \approx \theta \qquad \cos\theta \approx 1 - \frac{\theta^2}{2} \qquad \tan\theta \approx \theta`,
        booklet: true,
        tip: "θ must be in radians.",
      },
      {
        id: "arc-sector",
        name: "Arc length and sector area",
        tex: t`s = r\theta \qquad A = \tfrac{1}{2}r^2\theta`,
        booklet: false,
        tip: "θ in radians again. In degrees these formulae give nonsense.",
      },
      {
        id: "sine-rule",
        name: "Sine rule",
        tex: t`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`,
        booklet: false,
        tip: "Finding an angle? Watch for the ambiguous case: the obtuse angle 180° − θ may also work.",
      },
      {
        id: "cosine-rule",
        name: "Cosine rule",
        tex: t`a^2 = b^2 + c^2 - 2bc\cos A`,
        booklet: false,
      },
      {
        id: "triangle-area",
        name: "Area of a triangle",
        tex: t`\text{Area} = \tfrac{1}{2}ab\sin C`,
        booklet: false,
      },
    ],
  },
  {
    id: "differentiation",
    title: "Differentiation",
    strand: "Pure",
    formulas: [
      {
        id: "first-principles",
        name: "Differentiation from first principles",
        tex: t`f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}`,
        booklet: true,
      },
      {
        id: "power-rule",
        name: "Powers of x",
        tex: t`\frac{d}{dx}\left(x^n\right) = nx^{n-1}`,
        booklet: false,
      },
      {
        id: "exp-log-derivatives",
        name: "Exponentials and logarithms",
        tex: t`\frac{d}{dx}\left(e^{kx}\right) = ke^{kx} \qquad \frac{d}{dx}(\ln x) = \frac{1}{x} \qquad \frac{d}{dx}\left(a^{x}\right) = a^{x}\ln a`,
        booklet: false,
      },
      {
        id: "sin-cos-derivatives",
        name: "Sine and cosine",
        tex: t`\frac{d}{dx}(\sin kx) = k\cos kx \qquad \frac{d}{dx}(\cos kx) = -k\sin kx`,
        booklet: false,
        tip: "Only true with x in radians.",
      },
      {
        id: "other-trig-derivatives",
        name: "tan, sec, cosec and cot",
        tex: t`\begin{gathered} \frac{d}{dx}(\tan x) = \sec^2 x \qquad \frac{d}{dx}(\sec x) = \sec x \tan x \\ \frac{d}{dx}(\operatorname{cosec} x) = -\operatorname{cosec} x \cot x \qquad \frac{d}{dx}(\cot x) = -\operatorname{cosec}^2 x \end{gathered}`,
        booklet: true,
      },
      {
        id: "product-rule",
        name: "Product rule",
        tex: t`\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}`,
        booklet: true,
      },
      {
        id: "quotient-rule",
        name: "Quotient rule",
        tex: t`\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\dfrac{du}{dx} - u\dfrac{dv}{dx}}{v^2}`,
        booklet: true,
      },
      {
        id: "chain-rule",
        name: "Chain rule",
        tex: t`\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}`,
        booklet: true,
        tip: "Multiply by the derivative of the inside. Easy to forget under exam pressure.",
      },
      {
        id: "parametric-differentiation",
        name: "Parametric differentiation",
        tex: t`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
        booklet: false,
      },
      {
        id: "stationary-points",
        name: "Stationary points",
        tex: t`\frac{dy}{dx} = 0, \qquad \frac{d^2y}{dx^2} > 0 \Rightarrow \text{minimum}, \qquad \frac{d^2y}{dx^2} < 0 \Rightarrow \text{maximum}`,
        booklet: false,
        tip: "If the second derivative is 0 the test tells you nothing. Check the gradient either side instead.",
      },
    ],
  },
  {
    id: "integration",
    title: "Integration",
    strand: "Pure",
    formulas: [
      {
        id: "power-integration",
        name: "Powers of x",
        tex: t`\int x^n \, dx = \frac{x^{n+1}}{n + 1} + c \qquad n \neq -1`,
        booklet: false,
      },
      {
        id: "standard-integrals",
        name: "Standard integrals",
        tex: t`\begin{gathered} \int e^{kx}\,dx = \tfrac{1}{k}e^{kx} + c \qquad \int \frac{1}{x}\,dx = \ln|x| + c \\ \int \sin kx\,dx = -\tfrac{1}{k}\cos kx + c \qquad \int \cos kx\,dx = \tfrac{1}{k}\sin kx + c \\ \int \sec^2 kx\,dx = \tfrac{1}{k}\tan kx + c \end{gathered}`,
        booklet: false,
      },
      {
        id: "f-prime-over-f",
        name: "f′(x) over f(x)",
        tex: t`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c`,
        booklet: true,
      },
      {
        id: "tan-cot-integrals",
        name: "tan and cot",
        tex: t`\int \tan x\,dx = \ln|\sec x| + c \qquad \int \cot x\,dx = \ln|\sin x| + c`,
        booklet: true,
      },
      {
        id: "integration-by-parts",
        name: "Integration by parts",
        tex: t`\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx`,
        booklet: true,
        tip: "Choose u as the part that gets simpler when you differentiate it, usually the polynomial. The exception is ln x: make that u.",
      },
    ],
  },
  {
    id: "numerical-methods",
    title: "Numerical methods",
    strand: "Pure",
    formulas: [
      {
        id: "trapezium-rule",
        name: "Trapezium rule",
        tex: t`\int_a^b y\,dx \approx \tfrac{1}{2}h\left\{(y_0 + y_n) + 2(y_1 + y_2 + \dots + y_{n-1})\right\}, \qquad h = \frac{b - a}{n}`,
        booklet: true,
        tip: "n strips means n + 1 y-values.",
      },
      {
        id: "newton-raphson",
        name: "Newton–Raphson",
        tex: t`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`,
        booklet: true,
        tip: "Fails when f′(xₙ) is close to 0, because the tangent is nearly flat and shoots far away.",
      },
    ],
  },
  {
    id: "vectors",
    title: "Vectors",
    strand: "Pure",
    formulas: [
      {
        id: "magnitude",
        name: "Magnitude and unit vector",
        tex: t`|x\mathbf{i} + y\mathbf{j} + z\mathbf{k}| = \sqrt{x^2 + y^2 + z^2} \qquad \hat{\mathbf{a}} = \frac{\mathbf{a}}{|\mathbf{a}|}`,
        booklet: false,
      },
    ],
  },
  {
    id: "probability",
    title: "Probability",
    strand: "Statistics",
    formulas: [
      {
        id: "addition-rule",
        name: "Addition rule",
        tex: t`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
        booklet: true,
      },
      {
        id: "multiplication-rule",
        name: "Conditional probability",
        tex: t`P(A \cap B) = P(A) \times P(B \mid A)`,
        booklet: true,
      },
      {
        id: "independence",
        name: "Independent and mutually exclusive events",
        tex: t`\begin{gathered} \text{Independent: } P(A \cap B) = P(A) \times P(B) \\ \text{Mutually exclusive: } P(A \cap B) = 0 \end{gathered}`,
        booklet: false,
      },
    ],
  },
  {
    id: "data",
    title: "Statistical measures",
    strand: "Statistics",
    formulas: [
      {
        id: "mean",
        name: "Mean",
        tex: t`\bar{x} = \frac{\sum x}{n} \qquad \bar{x} = \frac{\sum fx}{\sum f}`,
        booklet: false,
      },
      {
        id: "variance",
        name: "Variance and standard deviation",
        tex: t`\sigma^2 = \frac{\sum (x - \bar{x})^2}{n} = \frac{\sum x^2}{n} - \bar{x}^2 \qquad \sigma = \sqrt{\sigma^2}`,
        booklet: true,
      },
    ],
  },
  {
    id: "distributions",
    title: "Distributions",
    strand: "Statistics",
    formulas: [
      {
        id: "binomial-distribution",
        name: "Binomial distribution",
        tex: t`X \sim B(n, p): \quad P(X = x) = \binom{n}{x}p^x(1 - p)^{n - x}, \qquad E(X) = np, \qquad \operatorname{Var}(X) = np(1 - p)`,
        booklet: true,
        tip: "Fixed number of trials, two outcomes, constant p, independent trials. If asked to justify the model, state these in context.",
      },
      {
        id: "standardising",
        name: "Standardising a normal variable",
        tex: t`X \sim N(\mu, \sigma^2) \;\Rightarrow\; Z = \frac{X - \mu}{\sigma} \sim N(0, 1)`,
        booklet: false,
      },
      {
        id: "sample-mean",
        name: "Distribution of the sample mean",
        tex: t`\frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim N(0, 1)`,
        booklet: true,
      },
    ],
  },
  {
    id: "kinematics",
    title: "Kinematics",
    strand: "Mechanics",
    formulas: [
      {
        id: "suvat",
        name: "Constant acceleration (suvat)",
        tex: t`\begin{gathered} v = u + at \qquad s = ut + \tfrac{1}{2}at^2 \qquad s = vt - \tfrac{1}{2}at^2 \\ s = \tfrac{1}{2}(u + v)t \qquad v^2 = u^2 + 2as \end{gathered}`,
        booklet: true,
        tip: "Only for constant acceleration. Write down the three values you know and the one you want, then pick the equation.",
      },
      {
        id: "variable-acceleration",
        name: "Variable acceleration",
        tex: t`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} = \frac{d^2s}{dt^2} \qquad s = \int v\,dt \qquad v = \int a\,dt`,
        booklet: false,
      },
      {
        id: "projectiles",
        name: "Projectiles",
        tex: t`x = (u\cos\theta)\,t \qquad y = (u\sin\theta)\,t - \tfrac{1}{2}gt^2`,
        booklet: false,
        tip: "Treat horizontal and vertical motion separately. Horizontal velocity never changes.",
      },
    ],
  },
  {
    id: "forces",
    title: "Forces and moments",
    strand: "Mechanics",
    formulas: [
      {
        id: "newtons-second-law",
        name: "Newton's second law and weight",
        tex: t`F = ma \qquad W = mg`,
        booklet: false,
        tip: "Use the value of g the question gives, usually 9.8 m s⁻².",
      },
      {
        id: "friction",
        name: "Friction",
        tex: t`F \le \mu R`,
        booklet: false,
        tip: "F = μR only when the object is moving or on the point of slipping.",
      },
      {
        id: "moments",
        name: "Moment of a force",
        tex: t`\text{Moment} = F \times d`,
        booklet: false,
        tip: "d is the perpendicular distance from the pivot to the line of action of the force.",
      },
    ],
  },
];
