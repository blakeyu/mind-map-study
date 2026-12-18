// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: [['Arithmetic sequence', '等差数列'], ['has a common difference equal to the graph’s', '的公差等于其图像的'], ['Slope', '斜率']],
    gaps: { 2: [['y-intercept', 'y 轴截距'], ['Range', '值域']] },
    question: ['The sequence 7, 11, 15, … is graphed with n on the horizontal axis. What is the slope, and why are the points not joined?', '把数列 7, 11, 15, … 画在图上，横轴为 n。斜率是多少？为什么这些点不连成线？'],
    explanation: ['The slope is the common difference, 4, because each step of 1 in n adds 4. The domain is the natural numbers, so there are no terms between the points: tₙ = 4n + 3 is a discrete linear function.', '斜率等于公差 4，因为 n 每增加 1，项就增加 4。定义域是正整数，点与点之间没有项：tₙ = 4n + 3 是离散的线性函数。']
  },
  {
    path: [['Product of two binomials', '两个二项式的积'], ['equals the area of a rectangle whose', '等于一个长方形的面积，该长方形的'], ['Side lengths are the binomials', '边长就是这两个二项式']],
    gaps: { 1: [['equals the perimeter of a rectangle whose', '等于一个长方形的周长，该长方形的'], ['equals the difference of a rectangle’s', '等于一个长方形以下两者之差：']] },
    question: ['Why is (x + 3)² not equal to x² + 9?', '为什么 (x + 3)² 不等于 x² + 9？'],
    explanation: ['A square with side x + 3 splits into x², two rectangles of 3x and a 9: the total is x² + 6x + 9. Squaring only x and 3 leaves out the two 3x rectangles.', '边长为 x + 3 的正方形可以分成 x²、两个 3x 的长方形和 9：总面积为 x² + 6x + 9。只把 x 和 3 分别平方，就漏掉了两个 3x 长方形。']
  },
  {
    path: [['Two linear equations', '两个一次方程'], ['are graphed as lines that meet at the', '的图像是两条直线，相交于'], ['Point of intersection', '交点'], ['whose coordinates are the', '其坐标就是'], ['Solution of the system', '方程组的解']],
    gaps: { 1: [['are graphed as lines whose slopes give the', '的图像是两条直线，其斜率给出'], ['are added to give the', '相加得到']], 2: [['y-intercept', 'y 轴截距'], ['Slope', '斜率']], 4: [['Domain of the function', '函数的定义域'], ['Common difference', '公差']] },
    question: ['What does it mean when the two lines of a system are parallel?', '如果方程组的两条直线平行，说明什么？'],
    explanation: ['Parallel lines have the same slope and never meet, so no ordered pair satisfies both equations: the system has no solution. If the lines are the same line, every point on it is a solution.', '平行线斜率相同，永不相交，所以没有有序数对能同时满足两个方程：方程组无解。如果两条直线重合，直线上的每个点都是解。']
  }
];
