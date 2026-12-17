// BC Physics 11: https://curriculum.gov.bc.ca/curriculum/science/11/physics
// Keep IDs stable: progress is stored by point ID, not by position.
const unit = (id, icon, title, zh, topics) => ({ id, icon, title, zh, topics });
const topic = (id, title, zh, keyPoints) => ({ id, title, zh, keyPoints });
const point = (id, title, zh, answer, answerZh) => ({ id, title, zh, answer, answerZh });

export const physics = {
  id: 'physics', course: 'Physics 11', zh: '十一年级物理', progressKey: 'physics11-progress',
  branches: [
    unit('tools', '📐', 'Vectors & Graphs', '矢量与图像', [
      topic('vectors', 'Scalars & Vectors', '标量与矢量', [
        point('direction', 'When does direction matter?', '什么时候必须说明方向？',
          'A scalar needs only a magnitude and unit, like a speed of 5 m/s. A vector also needs direction. Two cyclists moving at 5 m/s in opposite directions have equal speeds but opposite velocities.',
          '标量只需大小和单位，如速率 5 m/s。矢量还需要方向。两人分别以 5 m/s 相向骑行，速率相同，速度方向相反。'),
        point('components', 'Resolve a vector into components', '如何将矢量分解为两个分量？',
          'For a vector of magnitude A at angle θ measured counterclockwise from +x, Aₓ = A cos θ and Aᵧ = A sin θ. A 10.0 N pull at 30.0° above the positive x-axis has components 8.66 N right and 5.00 N up.',
          '若大小为 A 的矢量从 x 轴正向逆时针转过 θ，则 Aₓ = A cos θ，Aᵧ = A sin θ。例如向右上方与水平成 30.0° 的 10.0 N 拉力可分为向右 8.66 N 和向上 5.00 N。'),
        point('resultant', 'Add and subtract vectors', '矢量如何相加和相减？',
          'Add corresponding components. Walking 3 m east then 4 m north gives a displacement of √(3² + 4²) = 5 m, about 53° north of east. To subtract a vector, reverse it and add.',
          '将同一坐标轴上的分量按正负号相加。先向东走 3 m，再向北走 4 m，位移大小为 √(3² + 4²) = 5 m，方向为东偏北约 53°。减去一个矢量等于加上它的反向矢量。')
      ]),
      topic('data', 'Graphical Analysis', '图像分析', [
        point('slope', 'What does a slope measure?', '斜率表示什么？',
          'Slope = Δy/Δx. Use two widely separated points on the best-fit line, not necessarily measured points. If position grows by 6.0 m in 2.0 s, the slope is 3.0 m/s. Keep units and appropriate significant figures.',
          '斜率 = Δy/Δx。在最佳拟合直线上选相距较远的两点，不一定是原始数据点。若位置在 2.0 s 内增加 6.0 m，斜率为 3.0 m/s。注意单位和有效数字。'),
        point('estimate', 'Interpolation vs. extrapolation', '内插与外推有何区别？',
          'Interpolation estimates between measurements. Extrapolation extends the model beyond the measured range. Predicting a train’s position after the last reading is less reliable because the train might start braking.',
          '内插是在测量范围内估算，外推是把模型延伸到测量范围之外。用最后一次记录预测火车之后的位置风险较大，因为火车可能开始制动。'),
        point('area', 'Interpret signed area under a graph', '如何理解图像下的有向面积？',
          'Check the graph’s meaning as well as the units. Areas below the time axis count as negative. On a velocity–time graph, (m/s) × s gives metres of displacement. Three seconds at +2 m/s then two at −2 m/s gives +2 m displacement but 10 m distance. On a force–displacement graph, N × m gives joules of work: a constant 20 N over 3 m is 60 J.',
          '既要看图像的物理意义，也要看单位。时间轴下方的面积记为负。速度–时间图中，(m/s) × s 得到位移的单位米。以 +2 m/s 运动 3 s，再以 −2 m/s 运动 2 s，位移为 +2 m，路程为 10 m。力–位移图中，N × m 得到功的单位焦耳：恒力 20 N 作用 3 m，做功 60 J。'),
        point('error', 'Percent error, percent difference and significant figures', '百分误差、百分差与有效数字',
          'Percent error compares a result with an accepted value: |experimental − accepted| / accepted × 100%. Measuring g = 9.6 m/s² against 9.81 m/s² gives about 2.1% error. Percent difference compares two measurements: |a − b| / ((a + b)/2) × 100%. Random errors scatter results; systematic errors shift them all one way. When multiplying or dividing, keep the fewest significant figures; when adding or subtracting, the fewest decimal places. Report a slope with units and suitable significant figures.',
          '百分误差把结果与公认值比较：|实验值 − 公认值| ÷ 公认值 × 100%。测得 g = 9.6 m/s²，公认值为 9.81 m/s²，误差约为 2.1%。百分差比较两个测量值：|a − b| ÷ ((a + b)/2) × 100%。随机误差使结果分散，系统误差使结果整体偏向一边。乘除时保留最少的有效数字位数，加减时保留最少的小数位数。报告斜率时要写单位，并保留合适的有效数字。')
      ])
    ]),
    unit('motion', '🚲', 'Motion', '运动学', [
      topic('linear', 'Straight-Line Motion', '直线运动', [
        point('uniform', 'Uniform velocity and position', '匀速直线运动的位置',
          'For constant velocity, x = x₀ + vt. A position–time graph is a straight line. A horizontal line means rest; a negative slope means motion toward decreasing x, not necessarily slowing down.',
          '速度恒定时，x = x₀ + vt，位置–时间图为直线。水平线表示静止；斜率为负表示沿 x 轴负向运动，不一定在减速。'),
        point('acceleration', 'Can negative acceleration increase speed?', '负加速度能让速率增大吗？',
          'Yes. Average acceleration is Δv/Δt. Going from −2 to −8 m/s in 3 s gives −2 m/s². Speed increases because velocity and acceleration point the same way.',
          '可以。平均加速度为 Δv/Δt。速度在 3 s 内从 −2 变为 −8 m/s，平均加速度为 −2 m/s²。加速度与速度同向时，速率增大。'),
        point('kinematics', 'Choose a constant-acceleration equation', '如何选用匀变速运动公式？',
          'Use v = v₀ + at for velocity, Δx = v₀t + ½at² for displacement, or v² = v₀² + 2aΔx when time is unknown. Starting from rest at 2 m/s² for 4 s gives 8 m/s and 16 m.',
          '求速度用 v = v₀ + at，求位移用 Δx = v₀t + ½at²，未知时间时可用 v² = v₀² + 2aΔx。从静止以 2 m/s² 加速 4 s，末速度为 8 m/s，位移为 16 m。')
      ]),
      topic('flight', 'Free Fall & Projectiles', '自由落体与抛体运动', [
        point('vertical', 'At the top of a vertical toss', '竖直上抛到最高点时',
          'Ignoring air resistance, a ball’s velocity is briefly zero at the top, but acceleration is still about 9.8 m/s² downward. With up positive, vᵧ = v₀ᵧ − gt throughout the flight.',
          '忽略空气阻力，球在最高点的瞬时速度为零，但加速度仍约为 9.8 m/s²，方向向下。取向上为正，全程满足 vᵧ = v₀ᵧ − gt。'),
        point('horizontal', 'A ball rolls off a table', '小球从桌边水平滚出',
          'The horizontal and vertical motions share the same time. Without air resistance, a ball rolling off a table of height h falls in t = √(2h/g), just like a dropped ball. Its horizontal displacement is vₓt.',
          '水平与竖直运动经历相同的时间。忽略空气阻力，从高 h 的桌面水平滚出的小球与同时自由落下的小球一样，经过 t = √(2h/g) 落地。水平位移为 vₓt。'),
        point('angled', 'Why does a tossed ball follow a parabola?', '斜抛的小球为什么沿抛物线运动？',
          'Neglecting drag, Δx = (v₀ cos θ)t and Δy = (v₀ sin θ)t − ½gt². Horizontal displacement grows linearly while vertical displacement is quadratic in time. At the peak only the vertical velocity vanishes.',
          '忽略空气阻力，Δx = (v₀ cos θ)t，Δy = (v₀ sin θ)t − ½gt²。水平位移随时间线性变化，竖直位移是时间的二次函数，因此轨迹为抛物线。最高点只有竖直分速度为零。')
      ])
    ]),
    unit('forces', '🛒', 'Forces & Newton’s Laws', '力与牛顿运动定律', [
      topic('newton', 'Newton’s Three Laws', '牛顿三定律', [
        point('inertia', 'Zero net force: must an object stop?', '合力为零时物体一定会停下吗？',
          'No. An object remains at rest or keeps moving at constant velocity unless a net external force acts. Mass measures inertia: a full cart resists changes in velocity more than an empty one.',
          '不一定。合外力为零时，物体保持静止或匀速直线运动。质量是惯性大小的量度：满载的购物车比空车更难改变速度。'),
        point('net', 'Find acceleration from a force diagram', '如何从受力图求加速度？',
          'Isolate one object and draw only forces acting on it. Sum forces along each axis: ΣF = ma. For a 4 kg cart with balanced vertical forces, take right as positive. Then ΣFₓ = 14 N − 6 N = 8 N and aₓ = 8 N / 4 kg = 2 m/s² to the right.',
          '选定一个物体，只画它受到的力。分别沿各轴求合力：ΣF = ma。质量为 4 kg 的小车竖直方向受力平衡。取向右为正，ΣFₓ = 14 N − 6 N = 8 N，故 aₓ = 8 N / 4 kg = 2 m/s²，方向向右。'),
        point('pairs', 'Why don’t action and reaction cancel?', '作用力与反作用力为何不互相抵消？',
          'The forces are simultaneous, equal in magnitude and opposite in direction, but act on different objects. Your foot pushes the ground backward; the ground pushes your foot forward. Of this pair, only the ground’s push acts on you. Your diagram also includes other forces such as your weight.',
          '两力同时产生、大小相等、方向相反，但作用在不同物体上。脚向后蹬地，地面向前推脚。这对力中只有地面对脚的推力作用在人身上。画人的受力图时还要画出重力等其他力。')
      ]),
      topic('contact', 'Contact Forces', '接触力', [
        point('normal', 'Normal force and tension', '支持力与绳的拉力',
          'A surface pushes perpendicular to itself. A taut rope pulls along its length. A 40 N box on a level floor pulled upward by a 10 N rope has a 30 N normal force if it stays at rest.',
          '支持力垂直于接触面，绷紧的绳沿绳的方向拉物体。重 40 N 的箱子静止在水平地面上，若绳向上拉 10 N，则地面支持力为 30 N。'),
        point('friction', 'Static vs. kinetic friction', '静摩擦力与滑动摩擦力',
          'Static friction adjusts up to μₛN to prevent slipping. Sliding friction is approximately μₖN and opposes relative sliding. If the maximum static friction is 12 N, a 5 N horizontal push on a resting box needs only 5 N of friction.',
          '静摩擦力按需变化，最大值为 μₛN。滑动摩擦力约为 μₖN，方向与相对滑动方向相反。若最大静摩擦力为 12 N，用 5 N 水平推静止箱子时，静摩擦力只需 5 N。'),
        point('spring', 'Hooke’s law and spring stiffness', '胡克定律与弹簧劲度系数',
          'Within the linear range, F = −kx, where x is the signed change from the relaxed length. The spring force opposes that deformation. Stretch a 200 N/m spring by 0.030 m and the restoring force has magnitude 6.0 N.',
          '在线性范围内，F = −kx，x 是相对原长的形变量，伸长为正，压缩为负。负号表示弹力与形变方向相反。把劲度系数为 200 N/m 的弹簧拉长 0.030 m，回复力大小为 6.0 N。')
      ])
    ]),
    unit('systems', '⚖️', 'Forces in Systems', '系统受力分析', [
      topic('balance', 'Weight & Equilibrium', '重力与平衡', [
        point('weight', 'Mass vs. weight', '质量与重力的区别',
          'Mass in kg measures inertia. Weight is a gravitational force of magnitude mg in newtons. A 50 kg person weighs about 490 N on Earth. On the Moon the person has less weight but the same mass.',
          '质量以 kg 计，反映惯性大小。重力大小为 mg，单位是牛顿。质量为 50 kg 的人在地球上受到约 490 N 的重力。在月球上重力减小，质量不变。'),
        point('elevator', 'What does an elevator scale read?', '电梯里的体重计显示什么？',
          'Apparent weight is the scale’s normal force N. With up positive, N − mg = ma. A 50 kg rider accelerating upward at 2.0 m/s² feels 590 N. Moving up at constant speed gives the usual 490 N.',
          '视重是体重计提供的支持力 N。取向上为正，N − mg = ma。质量 50 kg 的乘客以 2.0 m/s² 向上加速时，视重为 590 N；匀速上升时仍为 490 N。'),
        point('equilibrium-force', 'A sign hanging from two cables', '两根绳悬挂一块招牌',
          'For translational equilibrium, both ΣFₓ and ΣFᵧ are zero. Two symmetric cables each at 30° above horizontal support a 100 N sign. Horizontal pulls cancel; 2T sin 30° = 100 N, so each tension is 100 N.',
          '平动平衡时，ΣFₓ 和 ΣFᵧ 都为零。两根对称的绳与水平面各成 30°，悬挂重 100 N 的招牌。水平分力抵消，2T sin 30° = 100 N，所以每根绳的拉力为 100 N。')
      ]),
      topic('connected', 'Ramps & Machines', '斜面与简单机械', [
        point('incline', 'Gravity on an incline', '斜面上的重力分解',
          'On a ramp at angle θ above horizontal, gravity contributes mg sin θ down the slope and mg cos θ into the ramp. With no friction or other applied force, a = g sin θ. At 30° this is 4.9 m/s².',
          '斜面与水平面夹角为 θ 时，重力沿斜面向下的分量为 mg sin θ，垂直压向斜面的分量为 mg cos θ。无摩擦和其他外加力时，a = g sin θ。倾角为 30° 时，a = 4.9 m/s²。'),
        point('angled-pull', 'Pulling a sled at an angle', '斜向上拉雪橇',
          'Pulling with force F at angle θ above level ground gives a forward component F cos θ. If vertical acceleration is zero, N = mg − F sin θ. Lifting slightly reduces the normal force and therefore sliding friction.',
          '沿与水平地面成 θ 角的方向向上拉，拉力 F 的前向分量为 F cos θ。竖直加速度为零时，N = mg − F sin θ。向上的分力会减小支持力，从而减小滑动摩擦力。'),
        point('machines', 'What does mechanical advantage measure?', '机械利益衡量什么？',
          'Mechanical advantage = output force ÷ input force. A lever, ramp, wedge, pulley, screw or wheel and axle can trade distance for force. On an ideal ramp 6 m long and 2 m high, a 100 N pull parallel to the ramp balances a 300 N load. The pull travels three times as far as the load rises.',
          '机械利益 = 输出力 ÷ 输入力。杠杆、斜面、楔子、滑轮、螺旋和轮轴都可以用距离换取力。理想斜面长 6 m、高 2 m，沿斜面用 100 N 的力就能平衡重 300 N 的物体，但拉动距离是提升高度的三倍。'),
        // https://learning.royalbcmuseum.bc.ca/playlist/indigenous-simple-machines/
        point('wedge', 'How can a wedge split a plank?', '楔子如何劈出木板？',
          'The Royal BC Museum shows a First Peoples woodworking technique using antler wedges to separate a plank from a log. A wedge acts like two inclined planes. Its long forward motion produces a smaller sideways displacement with greater force, separating the wood along the grain.',
          '皇家 BC 博物馆展示了一种原住民族木工技艺：用鹿角制成的楔子从原木上劈出木板。楔子相当于两个斜面，把较长的前进距离转化为较小的横向位移和较大的横向力，使木材顺着纹理分开。'),
        point('two-carts', 'Two carts, one acceleration', '两辆小车如何一起加速？',
          'A 12 N pull on a 4 kg cart tows a 2 kg cart with a taut, light cord on a frictionless track. For both carts, a = 12/6 = 2 m/s². Isolate the trailing cart: tension T = 2 × 2 = 4 N.',
          '在无摩擦轨道上，用 12 N 的力拉 4 kg 的小车，它通过绷紧的轻绳拖动 2 kg 的小车。整体加速度 a = 12/6 = 2 m/s²。单独分析后车，绳的拉力 T = 2 × 2 = 4 N。')
      ])
    ]),
    unit('energy', '⚡', 'Work & Energy', '功与能量', [
      topic('mechanical', 'Mechanical Energy', '机械能', [
        point('work', 'When does a force do work?', '力在什么情况下做功？',
          'For a constant force, W = Fd cos θ, where θ is the angle between force and displacement. A 20 N force parallel to a 3 m displacement does 60 J of work. A perpendicular force does none.',
          '恒力做功 W = Fd cos θ，θ 是力与位移的夹角。20 N 的力沿力的方向推动物体移动 3 m，做功 60 J。力与位移垂直时不做功。'),
        point('kinetic', 'Work–energy theorem', '动能定理',
          'Net work equals the change in kinetic energy: Wₙₑₜ = ΔK, with K = ½mv². A 2 kg cart speeding up from 3 to 5 m/s gains 25 − 9 = 16 J. Negative net work reduces speed.',
          '合力做的功等于动能的变化：W合 = ΔK，其中 K = ½mv²。2 kg 的小车从 3 m/s 加速到 5 m/s，动能增加 25 − 9 = 16 J。合力做负功时速率减小。'),
        point('potential', 'Gravitational and elastic potential energy', '重力势能与弹性势能',
          'Near Earth, ΔU = mgΔh. Only the change in height matters, not the path. A spring obeying Hooke’s law stores U = ½kx² relative to its relaxed length. Doubling the stretch quadruples the stored energy.',
          '在地球表面附近，重力势能变化 ΔU = mgΔh，只与高度差有关，与路径无关。符合胡克定律的弹簧相对原长形变 x 时储存的弹性势能 U = ½kx²。形变量加倍，势能变为四倍。')
      ]),
      topic('transfer', 'Power & Heat', '功率与热量', [
        point('conservation', 'Where does energy go on a descent?', '下坡时能量去了哪里？',
          'Energy cannot be created or destroyed. Starting from rest and sliding down a frictionless 5 m drop gives mgh = ½mv², so v ≈ 9.9 m/s. With friction, some energy becomes thermal energy and the final speed is lower.',
          '能量不能凭空产生或消失。从静止沿光滑斜面下降 5 m，mgh = ½mv²，因此 v ≈ 9.9 m/s。若有摩擦，部分机械能转化为内能，末速率较小。'),
        point('power', 'Power vs. energy', '功率和能量有什么不同？',
          'Average power P = ΔE/Δt. One watt is one joule per second. Two students of equal mass climbing the same stairs gain equal gravitational potential energy. The one taking half as long develops twice the average lifting power.',
          '平均功率 P = ΔE/Δt，1 W = 1 J/s。质量相同的两名学生登上同一段楼梯，重力势能增加量相同。所用时间减半，克服重力做功的平均功率就加倍。'),
        point('heat', 'Specific heat capacity', '比热容',
          'Without a change of phase, Q = mcΔT. Specific heat capacity c tells us the energy needed per kilogram per degree of temperature rise. For water, c ≈ 4180 J/(kg·°C). Warming 0.50 kg of water by 10 °C takes about 0.50 × 4180 × 10 = 20,900 J.',
          '物态不变时，Q = mcΔT。比热容 c 表示单位质量的物质升温一度所需的能量。水的比热容约为 4180 J/(kg·°C)。要让 0.50 kg 水升温 10 °C，需吸收约 0.50 × 4180 × 10 = 20,900 J 的热量。'),
        point('thermal', 'Predict a mixture’s final temperature', '如何预测混合后的平衡温度？',
          'Heat flows from hot to cold until temperatures match. In an insulated calorimeter the energy lost equals the energy gained. Mix equal masses of water at 60 °C and 20 °C: neglecting heat absorbed by the cup, both reach 40 °C. Different masses or materials require balancing the mcΔT terms.',
          '热量从高温物体传向低温物体，直到温度相同。在绝热量热计中，放出的热量等于吸收的热量。将等质量的 60 °C 和 20 °C 的水混合，忽略杯子吸热，最终温度为 40 °C。质量或材料不同时需用 mcΔT 列热平衡方程。'),
        point('efficiency', 'Efficiency and local energy choices', '效率与本地能源选择',
          'Efficiency = useful output energy ÷ input energy × 100%. A turbine and generator delivering 800 J of electrical energy from 1000 J of water energy is 80% efficient. Comparing BC energy projects also requires considering seasonal water flows, habitats and local First Nations’ knowledge and priorities.',
          '效率 = 有用输出能量 ÷ 输入能量 × 100%。水轮发电系统把 1000 J 的水能转化为 800 J 的电能，效率为 80%。比较 BC 省的能源项目时，还应考虑季节性水流、栖息地以及当地原住民族的知识和关切。')
      ])
    ]),
    unit('electricity', '🔋', 'Electric Circuits', '电路', [
      topic('electrical', 'Current, Voltage & Resistance', '电流、电压与电阻', [
        point('current', 'What flows in a circuit?', '电路中流动的是什么？',
          'Current is the rate of charge flow: I = ΔQ/Δt. If 6 C pass a point in 3 s, the current is 2 A. Conventional current follows positive charge flow, opposite to electron drift in metal wires.',
          '电流是单位时间内通过某截面的电荷量：I = ΔQ/Δt。3 s 内通过 6 C 的电荷，电流为 2 A。规定正电荷定向移动的方向为电流方向，与金属导线中电子漂移的方向相反。'),
        point('voltage', 'Voltage as energy per charge', '电压与单位电荷的能量',
          'Potential difference is the change in electric potential energy per unit charge: ΔV = ΔU/Q. One volt is one joule per coulomb. A 9 V source supplies 18 J of energy to 2 C of charge.',
          '电势差是单位电荷对应的电势能变化：ΔV = ΔU/Q。1 V = 1 J/C。9 V 的电源为 2 C 的电荷提供 18 J 的能量。'),
        point('emf', 'EMF vs. terminal voltage', '电动势与端电压',
          'Electromotive force ε is the energy supplied by the source per unit charge. For a battery delivering current I through internal resistance r, terminal voltage V = ε − Ir. With ε = 1.5 V, r = 0.2 Ω and I = 0.5 A, the terminals supply 1.4 V.',
          '电动势 ε 是电源为单位电荷提供的能量。电池放电时，电流为 I，内阻为 r，端电压 V = ε − Ir。若 ε = 1.5 V、r = 0.2 Ω、I = 0.5 A，端电压为 1.4 V。'),
        point('ohm', 'Ohm’s law and the V–I graph', '欧姆定律与伏安特性曲线',
          'For an ohmic resistor at constant temperature, V = IR. A 12 V drop across 6 Ω gives I = 2 A. Plot voltage vertically against current horizontally: the straight line’s slope equals resistance. A heating filament may give a curve.',
          '温度恒定的欧姆电阻满足 V = IR。6 Ω 的电阻两端电压为 12 V 时，I = 2 A。以电压为纵轴、电流为横轴，直线斜率等于电阻。灯丝升温时图线可能弯曲。')
      ]),
      topic('networks', 'DC Circuit Analysis', '直流电路分析', [
        point('series', 'Series resistors and loop voltage', '串联电阻与回路电压',
          'Series components carry the same current. Resistances add. Kirchhoff’s voltage law says the voltage changes around a closed loop sum to zero. With 2 Ω and 4 Ω in series across 12 V, I = 2 A and the drops are 4 V and 8 V.',
          '串联元件的电流相同，总电阻等于各电阻之和。根据基尔霍夫电压定律，沿闭合回路各电势变化的代数和为零。2 Ω 与 4 Ω 串联接在 12 V 电源两端，电流为 2 A，分压分别为 4 V 和 8 V。'),
        point('parallel', 'Parallel branches and junction current', '并联支路与节点电流',
          'Parallel branches share a voltage. By Kirchhoff’s current law, current entering a junction equals current leaving it. For 6 Ω and 3 Ω across 12 V, branch currents are 2 A and 4 A. The total is 6 A, so equivalent resistance is 2 Ω. In general, 1/Rₑq = Σ(1/Rᵢ).',
          '并联各支路的电压相同。根据基尔霍夫电流定律，流入节点的电流总和等于流出的电流总和。6 Ω 与 3 Ω 并联接在 12 V 电源两端，支路电流为 2 A 和 4 A，总电流为 6 A，等效电阻为 2 Ω。一般有 1/R总 = Σ(1/Rᵢ)。'),
        point('electric-power', 'Electrical power and energy use', '电功率与用电量',
          'For a DC device P = VI. For a resistor P = I²R = V²/R. At constant power, energy E = Pt. A 60 W lamp on for 5 h uses 300 Wh = 0.30 kWh. A kilowatt-hour measures energy, not power.',
          '直流用电器的功率 P = VI。对电阻，P = I²R = V²/R。功率恒定时，电能 E = Pt。一盏 60 W 的灯工作 5 h，耗电 300 Wh = 0.30 kWh。千瓦时是能量单位，不是功率单位。')
      ])
    ]),
    unit('waves', '🌊', 'Waves', '波动', [
      topic('wave-model', 'Wave Properties', '波的特征', [
        point('wave-types', 'Transverse vs. longitudinal waves', '横波与纵波的区别',
          'A wave transfers energy without bulk transport of matter. On a rope the disturbance is perpendicular to the direction of travel (transverse). In a sound wave in air, particles vibrate parallel to travel (longitudinal), producing compressions and rarefactions.',
          '波传递能量，介质整体不随波迁移。绳波中质点的振动方向与波传播方向垂直，属于横波。空气中的声波使质点沿传播方向振动，出现密部与疏部，属于纵波。'),
        point('period', 'Amplitude, wavelength, period and frequency', '振幅、波长、周期与频率',
          'Amplitude is maximum displacement from equilibrium. Wavelength λ is the distance between successive points in phase, such as adjacent crests or adjacent compressions. Period T is time per cycle, and frequency f = 1/T counts cycles per second. A 0.020 s period gives 50 Hz.',
          '振幅是偏离平衡位置的最大距离。波长 λ 是相邻两个同相位点之间的距离，如相邻两个波峰或相邻两个密部之间的距离。周期 T 是一次完整振动的时间，频率 f = 1/T 表示每秒振动次数。周期为 0.020 s 时，频率为 50 Hz。'),
        point('wavefront', 'Pulse, periodic wave or circular wave?', '脉冲、周期波与圆形波有何区别？',
          'A single disturbance creates a pulse, while repeated regular disturbances create a periodic wave. Wavefront shape is a separate property. A point touching still water produces circular ripples, whereas a straight bar can generate nearly straight wavefronts.',
          '一次扰动产生一个脉冲，有规律的重复扰动产生周期波。波面的形状是另一个特征。用一点轻触静水会产生圆形波纹，用直杆拍打水面可形成近似直线的波面。'),
        point('wave-speed', 'How are wave speed and wavelength related?', '波速与波长有什么关系？',
          'A periodic wave travels one wavelength each period: v = λ/T = fλ. A 5.0 Hz wave with wavelength 0.80 m moves at 4.0 m/s. If speed stays fixed and frequency doubles, wavelength halves.',
          '周期波每经过一个周期就传播一个波长，因此 v = λ/T = fλ。频率为 5.0 Hz、波长为 0.80 m 的波，波速为 4.0 m/s。波速不变时，频率加倍，波长减半。')
      ]),
      topic('behaviour', 'Wave Behaviour', '波的传播现象', [
        point('reflection', 'Reflection and transmission', '反射与透射',
          'At a boundary, some wave energy may return and some may pass through. The reflection angle equals the incidence angle, measured from the normal. A rope pulse reflects inverted at a fixed end and upright at a free end.',
          '波遇到界面时，部分能量可能反射，部分可能透射。以法线为基准，反射角等于入射角。绳上的脉冲在固定端反射时上下颠倒，在自由端反射时不颠倒。'),
        point('refraction', 'Refraction vs. diffraction', '折射与衍射的区别',
          'Refraction is a change of direction as a wave enters another medium obliquely and changes speed. Frequency stays the same, so wavelength changes. Diffraction is spreading around an edge or through a gap, most noticeable for gaps comparable to the wavelength.',
          '波斜入射到另一种介质时，波速改变可使传播方向发生偏折，这叫折射。频率不变，波长改变。波绕过边缘或穿过狭缝后散开的现象叫衍射，当缝宽与波长相近时尤其明显。'),
        point('superposition', 'Constructive and destructive interference', '相长干涉与相消干涉',
          'When waves overlap, add their signed displacements. Two +2 cm crests give +4 cm. A +2 cm crest and a −2 cm trough give zero displacement at that instant. The pulses then continue travelling.',
          '波相遇时，各点的位移按正负号相加。两个 +2 cm 的波峰叠加得到 +4 cm；+2 cm 的波峰与 −2 cm 的波谷叠加，该处瞬时位移为零。相遇后两个脉冲继续传播。')
      ])
    ]),
    unit('sound', '🎵', 'Sound & Resonance', '声与共振', [
      topic('hearing', 'Sound in Everyday Life', '生活中的声音', [
        point('medium', 'Sound speed and echoes', '声速与回声',
          'Sound needs a material medium and cannot travel through a vacuum. In air at 20 °C it travels at about 343 m/s. An echo takes 0.40 s to return. The wall is about 343 × 0.40/2 = 69 m away because sound travels both ways.',
          '声音需要介质，不能在真空中传播。在 20 °C 的空气中，声速约为 343 m/s。若经过 0.40 s 听到回声，墙距约为 343 × 0.40/2 = 69 m，除以二是因为声音走了一个来回。'),
        point('pitch', 'Pitch, loudness and timbre', '音调、响度与音色',
          'Higher frequency usually means higher pitch. At the same frequency, greater pressure amplitude means greater intensity and generally louder sound. A flute and a violin playing the same note sound different because their harmonic content differs.',
          '频率越高，音调通常越高。频率相同时，声压振幅越大，声强越大，听起来通常越响。长笛和小提琴演奏同一个音时，因谐波成分不同，音色也不同。'),
        point('doppler', 'Why does a passing siren change pitch?', '为什么警笛经过时音调会变化？',
          'The Doppler effect changes the observed frequency. A moving source crowds wavefronts ahead of it, giving a stationary listener a higher frequency on approach. Behind it the wavefronts are farther apart, giving a lower frequency as it recedes.',
          '这是多普勒效应。运动的声源使前方的波面更密，静止的听者在声源靠近时听到的频率较高。声源后方的波面较疏，声源远离时听到的频率较低。')
      ]),
      topic('resonance', 'Standing Waves & Resonance', '驻波与共振', [
        point('nodes', 'Nodes and antinodes', '波节与波腹',
          'Two waves of equal amplitude and frequency travelling in opposite directions can form a standing wave. Nodes never move; antinodes have maximum oscillation amplitude. Adjacent nodes are λ/2 apart. A node and its nearest antinode are λ/4 apart.',
          '频率和振幅相同、传播方向相反的两列波可形成驻波。波节始终不动，波腹的振幅最大。相邻波节间距为 λ/2，波节与最近波腹的间距为 λ/4。'),
        point('harmonics', 'Which wavelengths fit a string or pipe?', '弦和空气柱允许哪些波长？',
          'A string fixed at both ends has nodes at both ends, so L = nλ/2 for n = 1, 2, 3, … . An ideal open pipe has displacement antinodes at both ends and the same wavelength rule. A pipe closed at one end fits odd multiples of λ/4.',
          '两端固定的弦两端都是波节，因此 L = nλ/2，n = 1、2、3……。理想两端开口管的两端都是位移波腹，波长规律相同。一端封闭、一端开口的管长只能是 λ/4 的奇数倍。'),
        point('driving', 'Resonance and beats', '共振与拍频',
          'Driving a system near a natural frequency can build a large amplitude, like pushing a swing in rhythm. Beats are different: two close frequencies alternately reinforce and cancel. Tones at 440 Hz and 443 Hz produce 3 beats per second.',
          '当驱动频率接近系统的固有频率时，振幅可能显著增大，如有节奏地推秋千，这叫共振。拍是另一种现象：两个相近频率的波交替加强和削弱。440 Hz 与 443 Hz 的声音叠加，每秒出现 3 次强弱变化。')
      ])
    ])
  ]
};
