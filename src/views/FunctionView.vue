<template>
  <div class="body">
    <FunctionA ref="functionA" :calcFunctionService="calcFunctionService" />
    <FunctionB ref="functionB" :calcFunctionService="calcFunctionService" />
    <FunctionC :calcFunctionService="calcFunctionService" />
  </div>
</template>

<script>
import FunctionA from '../components/FunctionA.vue'
import FunctionB from '../components/FunctionB.vue'
import FunctionC from '../components/FunctionC.vue'
import CalcFunctionService from '../plugins/CalcFunctionService'
import {
  angleTypeRad,
  angleTypeDeg,
  angleTypeGrad,
  errorTypeDivideByZero,
  errorTypePositiveInfinity,
  errorTypeNegativeInfinity,
  errorTypeNotANumber
} from '../store/calc'

class MyCalcFunctionService extends CalcFunctionService {
  initWithComponent (componentA, componentB) {
    this.componentA = componentA
    this.componentB = componentB

    super.init()
  }

  init () {
    super.init()
  }

  setDispError (type) {
    if (type === errorTypeDivideByZero) {
      this.componentA.setDispStr('Divide by zero')
    } else if (type === errorTypePositiveInfinity) {
      this.componentA.setDispStr('Infinity')
    } else if (type === errorTypeNegativeInfinity) {
      this.componentA.setDispStr('-Infinity')
    } else if (type === errorTypeNotANumber) {
      this.componentA.setDispStr('NaN')
    }
  }

  setDispResult (value) {
    this.componentA.setDispStr(this.valueToString(value, 15))
  }

  setDispEntry (entry) {
    this.componentA.setDispStr(entry)
  }

  setDispMemory (value) {
    this.componentA.setDispMemory(this.valueToString(value, 10))
  }

  memoryRecalled (flag) {
    this.componentA.setMrcButtonText(flag ? 'MC' : 'MR')
  }

  errorChanged (flag) {
    this.componentB.setErrorFlag(flag)
  }

  angleChanged (type) {
    if (type === angleTypeRad) {
      this.componentA.setDispAngle('RAD')
      this.componentB.setAngleButtonText('DEG')
    } else if (type === angleTypeDeg) {
      this.componentA.setDispAngle('DEG')
      this.componentB.setAngleButtonText('GRAD')
    } else if (type === angleTypeGrad) {
      this.componentA.setDispAngle('GRAD')
      this.componentB.setAngleButtonText('RAD')
    }
  }
}

export default {
  name: 'FunctionView',
  components: {
    FunctionA,
    FunctionB,
    FunctionC
  },
  data () {
    return {
      calcFunctionService: {}
    }
  },
  mounted () {
    console.log('FunctionView mounted')

    this.calcFunctionService = new MyCalcFunctionService(this.$store)
    this.calcFunctionService.initWithComponent(this.$refs.functionA, this.$refs.functionB)
  },
  beforeDestroy () {
    console.log('FunctionView beforeDestroy')
  }
}
</script>
